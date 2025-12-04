type Protocol = "UNKNOWN" | "HTTP/1.1" | "HTTP/2";
type MessageType = "REQUEST" | "RESPONSE";

interface HttpMessage {
  protocol: Protocol;
  streamId: number; // H2 为 Stream ID，H1 默认为 1（或序列号）
  type: MessageType;
  requestId?: number; // 用于配对 Request 和 Response
  headers?: Record<string, string>;
  body?: Buffer;
  rawFrame?: Buffer;
}

/**
 * ------------------------------------------------------------------
 * Connection Context
 * 维护单个 SSL 连接的状态 (Buffer, Protocol, State Machine)
 * ------------------------------------------------------------------
 */
class ConnectionContext {
  public sslPtr: string;
  public protocol: Protocol = "UNKNOWN";

  // 读写分别维护 Buffer（因为全双工）
  private readBuffer: Buffer = Buffer.alloc(0);
  private writeBuffer: Buffer = Buffer.alloc(0);

  // --- HTTP/1.1 暂存区 (等待 Body) ---
  private h1PendingReq: { headers: Record<string, string>; contentLength: number } | null = null;
  private h1PendingResp: { headers: Record<string, string>; contentLength: number } | null = null;

  // --- HTTP/2 暂存区 (等待 END_STREAM) ---
  // Map<StreamID, PartialMessage>
  private h2StreamStore = new Map<number, { headers: Record<string, string>; body: Buffer; type: MessageType }>();

  constructor(sslPtr: string) {
    this.sslPtr = sslPtr;
  }

  /**
   * 处理新到达的数据块
   * @param data 新收到的数据
   * @param direction 'READ' (Response) | 'WRITE' (Request)
   * @param onMessage 解析出完整消息时的回调
   */
  public onData(data: Buffer, direction: "READ" | "WRITE", onMessage: (msg: HttpMessage) => void) {
    // 1. 追加数据到对应 Buffer
    if (direction === "READ") {
      this.readBuffer = Buffer.concat([this.readBuffer, data]);
    } else {
      this.writeBuffer = Buffer.concat([this.writeBuffer, data]);
    }

    // 2. 尝试探测协议（如果未知）
    if (this.protocol === "UNKNOWN") {
      const buf = direction === "READ" ? this.readBuffer : this.writeBuffer;
      this.detectProtocol(buf);
    }

    // 3. 根据协议循环解析
    let buffer = direction === "READ" ? this.readBuffer : this.writeBuffer;

    if (this.protocol === "HTTP/1.1") {
      buffer = this.processHttp1(buffer, direction, onMessage);
    } else if (this.protocol === "HTTP/2") {
      buffer = this.processHttp2(buffer, direction, onMessage);
    }

    // 4. 更新回 Context 的 Buffer (BUG FIX)
    if (direction === "READ") {
      this.readBuffer = buffer;
    } else {
      this.writeBuffer = buffer;
    }
  }

  private detectProtocol(buffer: Buffer) {
    if (buffer.length < 24) return; // 数据太少，等下一次

    const str = buffer.subarray(0, 24).toString();
    // H2 Connection Preface
    if (str.startsWith("PRI * HTTP/2.0")) {
      this.protocol = "HTTP/2";
      console.log(`[${this.sslPtr}] Protocol detected: HTTP/2`);
    } else if (str.startsWith("HTTP/") || /^(GET|POST|PUT|HEAD|DELETE)/.test(str)) {
      this.protocol = "HTTP/1.1";
      console.log(`[${this.sslPtr}] Protocol detected: HTTP/1.1`);
    }
  }

  private parseH1Headers(str: string): Record<string, string> {
    const lines = str.split("\r\n");
    const headers: Record<string, string> = {};
    for (let i = 1; i < lines.length; i++) {
      const [key, ...vals] = lines[i].split(":");
      if (key) {
        headers[key.trim()] = vals.join(":").trim();
      }
    }
    return headers;
  }

  /**
   * ------------------------------------------------------------------
   * HTTP/1.1 解析逻辑 (基于 Content-Length 的状态机)
   * ------------------------------------------------------------------
   */
  private processHttp1(buffer: Buffer, direction: "READ" | "WRITE", callback: (msg: HttpMessage) => void): Buffer {
    // 获取当前方向需要的字节数引用
    let pending = direction === "WRITE" ? this.h1PendingReq : this.h1PendingResp;
    while (buffer.length > 0) {
      // 状态 1: 正在等待 Header (bytesExpected === 0)
      if (!pending) {
        const boundary = buffer.indexOf("\r\n\r\n");
        if (boundary === -1) {
          break; // Header 还没收全，等待
        }

        // 提取 Header 部分
        const headerBuf = buffer.subarray(0, boundary + 4);
        const headerStr = headerBuf.toString();

        // 解析 Content-Length
        const clMatch = headerStr.match(/Content-Length:\s*(\d+)/i);
        const contentLength = clMatch ? parseInt(clMatch[1], 10) : 0;
        const headers = this.parseH1Headers(headerStr);
        // 判断是否是 Chunked (这里简化处理，只做标记，不解包 Chunk)
        // TODO: 如果是 Transfer-Encoding: chunked，这里需要更复杂的逻辑。
        // 暂时假设绝大多数 API 都是 Content-Length 或 0
        const isChunked = /Transfer-Encoding:\s*chunked/i.test(headerStr);

        // 建立暂存对象
        pending = { headers, contentLength };

        // 从 buffer 切掉 Header，准备进入阶段 2
        buffer = buffer.subarray(boundary + 4);
      }

      if (pending) {
        if (buffer.length >= pending.contentLength) {
          // Body 齐了！切下来
          const body = buffer.subarray(0, pending.contentLength);

          // --- 触发回调 (完整的 Header + Body) ---
          callback({
            protocol: "HTTP/1.1",
            streamId: 1,
            type: direction === "WRITE" ? "REQUEST" : "RESPONSE",
            headers: pending.headers,
            body: body,
          });

          // 消耗掉 Body，重置 Pending 状态
          buffer = buffer.subarray(pending.contentLength);
          pending = null;
        } else {
          // Body 还没齐，跳出循环，等待下一次 onData
          break;
        }
      }
    }

    if (direction === "WRITE") {
      this.h1PendingReq = pending;
    } else {
      this.h1PendingResp = pending;
    }

    return buffer;
  }

  /**
   * ------------------------------------------------------------------
   * HTTP/2 解析逻辑 (二进制帧切分)
   * ------------------------------------------------------------------
   *
   * 解析 HTTP/2 帧头 (前 9 字节)
   * +-----------------------------------------------+
   * |                 Length (24)                   |
   * +---------------+---------------+---------------+
   * |   Type (8)    |   Flags (8)   |
   * +-+-------------+---------------+-------------------------------+
   * |R|                 Stream Identifier (31)                      |
   * +-+-------------------------------------------------------------+
   *
   * todo! unchecked
   */
  private processHttp2(buffer: Buffer, direction: "READ" | "WRITE", callback: (msg: HttpMessage) => void): Buffer {
    while (true) {
      // 跳过 Preface
      if (buffer.toString().startsWith("PRI * HTTP/2.0\r\n\r\nSM\r\n\r\n")) {
        buffer = buffer.slice(24);
        continue;
      }

      if (buffer.length < 9) break; // 帧头不足

      const length = (buffer[0] << 16) | (buffer[1] << 8) | buffer[2];
      const frameSize = 9 + length;

      if (buffer.length < frameSize) break; // 帧体不足

      // --- 提取完整帧 ---
      const frame = buffer.slice(0, frameSize);
      const frameType = frame[3];
      const flags = frame[4];
      const streamId = frame.readUInt32BE(5) & 0x7ffffff;

      // 0x1 = HEADERS, 0x0 = DATA
      if (frameType === 0x1 || frameType === 0x0) {
        // 获取或创建流存储
        let streamCtx = this.h2StreamStore.get(streamId);
        if (!streamCtx) {
          streamCtx = { headers: {}, body: Buffer.alloc(0), type: direction === "WRITE" ? "REQUEST" : "RESPONSE" };
          this.h2StreamStore.set(streamId, streamCtx);
        }

        // 如果是 DATA 帧，追加 Body
        if (frameType === 0x0) {
          streamCtx.body = Buffer.concat([streamCtx.body, frame.slice(9)]);
        }
        // 如果是 HEADERS 帧，通常需要 HPACK 解码才能拿到 Header
        // 这里为了演示，我们只标记它收到了 Header 帧
        else if (frameType === 0x1) {
          // streamCtx.headers = ... (需要 HPACK 解码库)
        }

        // --- 检查 END_STREAM 标志 (Bit 0) ---
        const isEndStream = (flags & 0x1) === 0x1;

        if (isEndStream) {
          // 流结束了！此时 streamCtx 里有完整的数据
          callback({
            protocol: "HTTP/2",
            streamId: streamId,
            type: streamCtx.type,
            headers: streamCtx.headers, // 注意：这里是空的，除非你接入 hpack
            body: streamCtx.body,
          });

          // 清理内存
          this.h2StreamStore.delete(streamId);
        }
      }

      buffer = buffer.slice(frameSize);
    }
    return buffer;
  }
}

/**
 * ------------------------------------------------------------------
 * Traffic Analyzer (Main Entry)
 * 管理所有 SSL 连接
 * ------------------------------------------------------------------
 */
export class TrafficAnalyzer {
  // Map<SSL指针字符串, 上下文>
  private connections = new Map<string, ConnectionContext>();
  // 新增：为每个 SSL 连接维护一个请求队列
  private requestQueues = new Map<string, HttpMessage[]>();
  // 新增：全局请求ID计数器
  private nextRequestId = 1;

  /**
   * 模拟 Hook 到 SSL_write (Request)
   */
  public handleWrite(sslPtr: string, data: Buffer) {
    this.processData(sslPtr, data, "WRITE");
  }

  /**
   * 模拟 Hook 到 SSL_read (Response)
   */
  public handleRead(sslPtr: string, data: Buffer) {
    this.processData(sslPtr, data, "READ");
  }

  private processData(sslPtr: string, data: Buffer, dir: "READ" | "WRITE") {
    let ctx = this.connections.get(sslPtr);
    if (!ctx) {
      ctx = new ConnectionContext(sslPtr);
      this.connections.set(sslPtr, ctx);
    }

    // 回调函数现在将处理配对逻辑
    ctx.onData(data, dir, (msg) => {
      this.pairAndLogMessage(sslPtr, msg);
    });
  }

  // 新增的配对和日志记录函数
  private pairAndLogMessage(sslPtr: string, msg: HttpMessage) {
    // 获取或创建当前连接的请求队列
    if (!this.requestQueues.has(sslPtr)) {
      this.requestQueues.set(sslPtr, []);
    }
    const queue = this.requestQueues.get(sslPtr)!;

    if (msg.type === "REQUEST") {
      // 1. 为请求分配ID
      msg.requestId = this.nextRequestId++;

      // 2. 立即打印请求日志
      console.log(`\n>>> [REQUEST Captured] ID: ${msg.requestId} on SSL: ${sslPtr}`);
      this.logMessageDetails(msg);

      // 3. 将带ID的请求入队
      queue.push(msg);
    } else if (msg.type === "RESPONSE") {
      const request = queue.shift();
      if (request) {
        // 1. 从队列取出请求，将其ID赋给响应
        msg.requestId = request.requestId;

        // 2. 打印响应日志，并标明其对应的请求ID
        console.log(`\n<<< [RESPONSE Captured] For Request ID: ${msg.requestId} on SSL: ${sslPtr}`);
        this.logMessageDetails(msg);
      } else {
        // 无法配对的响应
        console.log(`\n⚠️ [Orphan RESPONSE Captured] on SSL: ${sslPtr}`);
        this.logMessageDetails(msg);
      }
    }
  }

  // logMessage 现在只负责打印单个消息的细节
  private logMessageDetails(msg: HttpMessage) {
    const idTag = msg.requestId ? `(ID: ${msg.requestId})` : "";
    console.log(`  Type: ${msg.type} ${idTag} | Proto: ${msg.protocol}`);
    if (msg.protocol === "HTTP/1.1") {
      console.log(`  Headers: ${JSON.stringify(msg.headers)}`);
    } else {
      // HTTP/2
      console.log(`  Stream ID: ${msg.streamId}`);
    }
    if (msg.body && msg.body.length > 0) {
      console.log(`  Body Length: ${msg.body.length}`);
      // 为了避免刷屏，只打印 body 的一部分
      const bodyForDisplay = msg.body.toString("utf-8");
      console.log(`  Body Preview: ${bodyForDisplay}`);
    } else {
      console.log(`  Body: (empty)`);
    }
  }
}
