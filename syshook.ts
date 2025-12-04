import * as common from "./common";

// hook io 函数
export function hook_io_redirect(md: Module, print_stacktrace: boolean = false) {
  let target_code_hex: string;
  let call_number_openat: number;
  let call_number_faccessat: number;
  let arch = Process.arch;
  if ("arm" === arch) {
    target_code_hex = "00 00 00 EF";
    call_number_openat = 322;
    call_number_faccessat = 334;
  } else if ("arm64" === arch) {
    target_code_hex = "01 00 00 D4";
    call_number_openat = 56;
    call_number_faccessat = 48;
  } else {
    console.log("arch not support!");
    return;
  }

  if (arch) {
    console.log("\nthe_arch = " + arch);
    // 直接 Process.enumerateModules()，可能会因为某些地址不可读造成非法访问
    let baseAddress = md.base;

    let log_str = "\npath = " + md.path + " , baseAddress = " + baseAddress + " , rangeAddress = " + md.base + " , size = " + md.size;

    console.log(log_str);

    Memory.scan(md.base, md.size, target_code_hex, {
      onMatch: function (match) {
        let code_address = match;
        let code_address_str = code_address.toString();
        if (code_address_str.endsWith("0") || code_address_str.endsWith("4") || code_address_str.endsWith("8") || code_address_str.endsWith("c")) {
          console.log("--------------------------");
          let call_number = 0;
          if ("arm" === arch) {
            // call_number = (code_address.sub(0x4).readS16() - 28672);  // 0x7000
            call_number = code_address.sub(0x4).readS32() & 0xfff;
          } else if ("arm64" === arch) {
            call_number = (code_address.sub(0x4).readS32() >> 5) & 0xffff;
          } else {
            console.log("the arch get call_number not support!");
          }
          // console.log(
          //   "find svc : address = " +
          //     code_address +
          //     " , call_number = " +
          //     call_number +
          //     " , offset = " +
          //     code_address.sub(baseAddress),
          // );

          // hook svc __NR_openat
          if (call_number_openat === call_number) {
            let target_hook_addr = code_address;
            let target_hook_addr_offset = target_hook_addr.sub(baseAddress);
            console.log(`find svc openat in ${md.name}, start inlinehook by frida!`);
            Interceptor.attach(target_hook_addr, {
              onEnter: function (args) {
                var log_str = "\nonEnter_" + target_hook_addr_offset + " , __NR_openat , args[1] = " + args[1].readCString();
                if (print_stacktrace) {
                  log_str += `\n${common.getStackTraceString(this.context, 4)}`;
                }
                this.log_str = log_str;
              },
              onLeave: function (retval) {
                var log_str = this.log_str;
                log_str += "\nonLeave_" + target_hook_addr_offset + " , __NR_openat , retval = " + retval;
                console.log(log_str);
              },
            });
          }

          // hook svc __NR_faccessat
          if (call_number_faccessat === call_number) {
            let target_hook_addr = code_address;
            let target_hook_addr_offset = target_hook_addr.sub(baseAddress);
            console.log(`find svc faccessat in ${md.name}, start inlinehook by frida!`);
            Interceptor.attach(target_hook_addr, {
              onEnter: function (args) {
                let log_str = "\nonEnter_" + target_hook_addr_offset + " , __NR_faccessat , args[1] = " + args[1].readCString();
                if (print_stacktrace) {
                  log_str += `\n${common.getStackTraceString(this.context, 4)}`;
                }
                this.log_str = log_str;
                // this.new_addr = Memory.allocUtf8String("/proc/self/status11");
                // args[1] = this.new_addr;
                // console.log("onEnter_" + target_hook_addr_offset + " , __NR_faccessat , args[1] = " + args[1].readCString());
              },
              onLeave: function (retval) {
                var log_str = this.log_str;
                log_str += "\nonLeave_" + target_hook_addr_offset + " , __NR_faccessat , retval = " + retval;
                console.log(log_str);
              },
            });
          }
        }
      },
      onComplete: function () {},
    });
  }
}
