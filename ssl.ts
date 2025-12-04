/**
 * Initializes 'addresses' dictionary and NativeFunctions.
 */
// "use strict";
// rpc.exports = {
//   setssllib: function (name) {
//     console.log("setSSLLib => " + name);
//     libname = name;
//     initializeGlobals();
//     return;
//   },
// };
import { TrafficAnalyzer } from "./traffic_analyzer";

const analyzer = new TrafficAnalyzer();

var addresses: Record<string, NativePointerValue> = {};
var SSL_get_fd: NativeFunction<any, any> | Function | null = null;
var SSL_get_session: NativeFunction<any, any> | Function | null = null;
var SSL_SESSION_get_id: NativeFunction<any, any> | Function | null = null;
var getpeername = null;
var getsockname = null;
var ntohs: NativeFunction<any, any> | null = null;
var ntohl: NativeFunction<any, any> | null = null;
var SSLstackwrite: NativeFunction<any, any> | null = null;
var SSLstackread: NativeFunction<any, any> | null = null;

var libname = "*libssl*";

function return_zero(args: any) {
  return 0;
}
function initializeGlobals() {
  var resolver = new ApiResolver("module");
  var exps = [
    [Process.platform == "darwin" ? "*libboringssl*" : "*libssl*", ["SSL_read", "SSL_write", "SSL_get_fd", "SSL_get_session", "SSL_SESSION_get_id"]], // for ios and Android
    [Process.platform == "darwin" ? "*libsystem*" : "*libc*", ["getpeername", "getsockname", "ntohs", "ntohl"]],
  ];
  // console.log(exps)
  for (var i = 0; i < exps.length; i++) {
    var lib = exps[i][0];
    var names = exps[i][1];
    for (var j = 0; j < names.length; j++) {
      var name = names[j];
      // console.log("exports:" + lib + "!" + name)
      var matches = resolver.enumerateMatches("exports:" + lib + "!" + name);
      if (matches.length == 0) {
        if (name == "SSL_get_fd") {
          addresses["SSL_get_fd"] = ptr(0);
          continue;
        }
        throw "Could not find " + lib + "!" + name;
      } else if (matches.length != 1) {
        // Sometimes Frida returns duplicates.
        var address = ptr(0);
        var s = "";
        var duplicates_only = true;
        for (var k = 0; k < matches.length; k++) {
          if (s.length != 0) {
            s += ", ";
          }
          s += matches[k].name + "@" + matches[k].address;
          if (address == ptr(0)) {
            address = matches[k].address;
          } else if (!address.equals(matches[k].address)) {
            duplicates_only = false;
          }
        }
        if (!duplicates_only) {
          throw "More than one match found for " + lib + "!" + name + ": " + s;
        }
      }
      addresses[name] = matches[0].address;
    }
  }
  if (addresses["SSL_get_fd"] == ptr(0)) {
    SSL_get_fd = return_zero;
  } else {
    SSL_get_fd = new NativeFunction(addresses["SSL_get_fd"], "int", ["pointer"]);
  }
  SSL_get_session = new NativeFunction(addresses["SSL_get_session"], "pointer", ["pointer"]);
  SSL_SESSION_get_id = new NativeFunction(addresses["SSL_SESSION_get_id"], "pointer", ["pointer", "pointer"]);
  getpeername = new NativeFunction(addresses["getpeername"], "int", ["int", "pointer", "pointer"]);
  getsockname = new NativeFunction(addresses["getsockname"], "int", ["int", "pointer", "pointer"]);
  ntohs = new NativeFunction(addresses["ntohs"], "uint16", ["uint16"]);
  ntohl = new NativeFunction(addresses["ntohl"], "uint32", ["uint32"]);
  if (SSL_get_fd == null || SSL_SESSION_get_id == null || SSL_get_session == null || getsockname == null || getpeername == null || ntohs == null || ntohl == null) {
    console.log("Failed to load SSL functions");
    return false;
  }
}
TrafficAnalyzer;
function ipToNumber(ip: any) {
  var num = 0;
  if (ip == "") {
    return num;
  }
  var aNum = ip.split(".");
  if (aNum.length != 4) {
    return num;
  }
  num += parseInt(aNum[0]) << 0;
  num += parseInt(aNum[1]) << 8;
  num += parseInt(aNum[2]) << 16;
  num += parseInt(aNum[3]) << 24;
  num = num >>> 0; //这个很关键，不然可能会出现负数的情况
  return num;
}

/**
 * Returns a dictionary of a sockfd's "src_addr", "src_port", "dst_addr", and
 * "dst_port".
 * @param {int} sockfd The file descriptor of the socket to inspect.
 * @param {boolean} isRead If true, the context is an SSL_read call. If
 *     false, the context is an SSL_write call.
 * @return {dict} Dictionary of sockfd's "src_addr", "src_port", "dst_addr",
 *     and "dst_port".
 */
function getPortsAndAddresses(sockfd: number, isRead: boolean) {
  var message: any = {};
  var src_dst = ["src", "dst"];
  for (var i = 0; i < src_dst.length; i++) {
    if ((src_dst[i] == "src") !== isRead) {
      var sockAddr: TcpEndpointAddress | null = Socket.localAddress(sockfd) as TcpEndpointAddress;
    } else {
      var sockAddr: TcpEndpointAddress | null = Socket.peerAddress(sockfd) as TcpEndpointAddress;
    }
    if (sockAddr == null) {
      // 网络超时or其他原因可能导致socket被关闭
      message[src_dst[i] + "_port"] = 0;
      message[src_dst[i] + "_addr"] = 0;
    } else {
      message[src_dst[i] + "_port"] = sockAddr.port & 0xffff;
      message[src_dst[i] + "_addr"] = ntohl!(ipToNumber(sockAddr.ip.split(":").pop()));
    }
    console.log("sockfd: " + sockfd + "\tsockAddr: " + sockAddr);
  }

  return message;
}
/**
 * Get the session_id of SSL object and return it as a hex string.
 * @param {!NativePointer} ssl A pointer to an SSL object.
 * @return {dict} A string representing the session_id of the SSL object's
 *     SSL_SESSION. For example,
 *     "59FD71B7B90202F359D89E66AE4E61247954E28431F6C6AC46625D472FF76336".
 */
function getSslSessionId(ssl: any) {
  var session = SSL_get_session!(ssl);
  if (session == 0) {
    return 0;
  }
  var len_ptr = Memory.alloc(4);
  var p = SSL_SESSION_get_id!(session, len_ptr);
  console.log("session_id: " + p + "\tsession: " + session + "\tssl: " + ssl);

  var len = len_ptr.readU32();
  var session_id = "";
  console.log("session_id: " + p + "\tsession: " + session + "\tssl: " + ssl + "\tlen: " + len + "data -> " + hexdump(p, { length: len }));
  for (var i = 0; i < len; i++) {
    // Read a byte, convert it to a hex string (0xAB ==> "AB"), and append
    // it to session_id.
    session_id += ("0" + p.add(i).readU8().toString(16).toUpperCase()).substr(-2);
  }
  return session_id;
}

let initialized = false;
export function HookSSL() {
  if (initialized) return;
  initialized = true;
  initializeGlobals();
  Interceptor.attach(addresses["SSL_read"], {
    onEnter: function (args) {
      // var message = getPortsAndAddresses(SSL_get_fd!(args[0]), true);
      // message["ssl_session_id"] = getSslSessionId(args[0]);
      // message["function"] = "SSL_read";
      // this.message = message;
      this.ssl = args[0];
      this.buf = args[1];
    },
    onLeave: function (retval: any) {
      retval |= 0; // Cast retval to 32-bit integer.
      if (retval <= 0) {
        return;
      }
      // console.log(this.buf.readByteArray(retval));
      analyzer.handleRead(this.ssl.toString(), readBuffer(this.buf, Number(retval))); // Magic
    },
  });

  Interceptor.attach(addresses["SSL_write"], {
    onEnter: function (args) {
      // var message = getPortsAndAddresses(SSL_get_fd!(args[0]), false);
      // message["ssl_session_id"] = getSslSessionId(args[0]);
      // message["function"] = "SSL_write";
      // console.log(args[1].readByteArray(Number(args[2])));
      analyzer.handleWrite(args[0].toString(), readBuffer(args[1], Number(args[2]))); // Magic
    },
    onLeave: function (retval) {},
  });
}

function readBuffer(ptr: NativePointer, length: number): Buffer {
  const arrayBuf = ptr.readByteArray(length);
  if (!arrayBuf) {
    return Buffer.alloc(0); // 返回空 Buffer，避免 null 导致崩溃
  }
  return Buffer.from(arrayBuf);
}
