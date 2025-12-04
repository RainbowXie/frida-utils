type Protocol = "UNKNOWN" | "HTTP/1.1" | "HTTP/2";
type MessageType = "REQUEST" | "RESPONSE";

interface HttpMessage {
  protocol: Protocol;
  streamId: number; // H2 为 Stream ID，H1 默认为 1（或序列号）
  type: MessageType;
  isComplete: boolean; // 是否是完整的包（H2 总是 true，H1 如果 body 未收完则 false）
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

  // HTTP/1.1 状态机变量
  private h1ReqBytesExpected: number = 0; // 0 表示正在等 Header
  private h1RespBytesExpected: number = 0;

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
      buffer = this.processHt;
    }
  }

  private detectProtocol(buffer: Buffer) {
    if (buffer.length < 4) return; // 数据太少，等下一次
  }

  /**
   * ------------------------------------------------------------------
   * HTTP/1.1 解析逻辑 (基于 Content-Length 的状态机)
   * ------------------------------------------------------------------
   */
  private processHttp1(buffer: Buffer, direction: "READ" | "WRITE", callback: (msg: HttpMessage) => void): Buffer {}

  /**
   * ------------------------------------------------------------------
   * HTTP/2 解析逻辑 (二进制帧切分)
   * ------------------------------------------------------------------
   */
}
