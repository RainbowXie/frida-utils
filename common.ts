let TAG = "[hookenv]";

var debug = true;

const jni_struct_array = {
  reserved0: 0,
  reserved1: 1,
  reserved2: 2,
  reserved3: 3,
  GetVersion: 4,
  DefineClass: 5,
  FindClass: 6,
  FromReflectedMethod: 7,
  FromReflectedField: 8,
  ToReflectedMethod: 9,
  GetSuperclass: 10,
  IsAssignableFrom: 11,
  ToReflectedField: 12,
  Throw: 13,
  ThrowNew: 14,
  ExceptionOccurred: 15,
  ExceptionDescribe: 16,
  ExceptionClear: 17,
  FatalError: 18,
  PushLocalFrame: 19,
  PopLocalFrame: 20,
  NewGlobalRef: 21,
  DeleteGlobalRef: 22,
  DeleteLocalRef: 23,
  IsSameObject: 24,
  NewLocalRef: 25,
  EnsureLocalCapacity: 26,
  AllocObject: 27,
  NewObject: 28,
  NewObjectV: 29,
  NewObjectA: 30,
  GetObjectClass: 31,
  IsInstanceOf: 32,
  GetMethodID: 33,
  CallObjectMethod: 34,
  CallObjectMethodV: 35,
  CallObjectMethodA: 36,
  CallBooleanMethod: 37,
  CallBooleanMethodV: 38,
  CallBooleanMethodA: 39,
  CallByteMethod: 40,
  CallByteMethodV: 41,
  CallByteMethodA: 42,
  CallCharMethod: 43,
  CallCharMethodV: 44,
  CallCharMethodA: 45,
  CallShortMethod: 46,
  CallShortMethodV: 47,
  CallShortMethodA: 48,
  CallIntMethod: 49,
  CallIntMethodV: 50,
  CallIntMethodA: 51,
  CallLongMethod: 52,
  CallLongMethodV: 53,
  CallLongMethodA: 54,
  CallFloatMethod: 55,
  CallFloatMethodV: 56,
  CallFloatMethodA: 57,
  CallDoubleMethod: 58,
  CallDoubleMethodV: 59,
  CallDoubleMethodA: 60,
  CallVoidMethod: 61,
  CallVoidMethodV: 62,
  CallVoidMethodA: 63,
  CallNonvirtualObjectMethod: 64,
  CallNonvirtualObjectMethodV: 65,
  CallNonvirtualObjectMethodA: 66,
  CallNonvirtualBooleanMethod: 67,
  CallNonvirtualBooleanMethodV: 68,
  CallNonvirtualBooleanMethodA: 69,
  CallNonvirtualByteMethod: 70,
  CallNonvirtualByteMethodV: 71,
  CallNonvirtualByteMethodA: 72,
  CallNonvirtualCharMethod: 73,
  CallNonvirtualCharMethodV: 74,
  CallNonvirtualCharMethodA: 75,
  CallNonvirtualShortMethod: 76,
  CallNonvirtualShortMethodV: 77,
  CallNonvirtualShortMethodA: 78,
  CallNonvirtualIntMethod: 79,
  CallNonvirtualIntMethodV: 80,
  CallNonvirtualIntMethodA: 81,
  CallNonvirtualLongMethod: 82,
  CallNonvirtualLongMethodV: 83,
  CallNonvirtualLongMethodA: 84,
  CallNonvirtualFloatMethod: 85,
  CallNonvirtualFloatMethodV: 86,
  CallNonvirtualFloatMethodA: 87,
  CallNonvirtualDoubleMethod: 88,
  CallNonvirtualDoubleMethodV: 89,
  CallNonvirtualDoubleMethodA: 90,
  CallNonvirtualVoidMethod: 91,
  CallNonvirtualVoidMethodV: 92,
  CallNonvirtualVoidMethodA: 93,
  GetFieldID: 94,
  GetObjectField: 95,
  GetBooleanField: 96,
  GetByteField: 97,
  GetCharField: 98,
  GetShortField: 99,
  GetIntField: 100,
  GetLongField: 101,
  GetFloatField: 102,
  GetDoubleField: 103,
  SetObjectField: 104,
  SetBooleanField: 105,
  SetByteField: 106,
  SetCharField: 107,
  SetShortField: 108,
  SetIntField: 109,
  SetLongField: 110,
  SetFloatField: 111,
  SetDoubleField: 112,
  GetStaticMethodID: 113,
  CallStaticObjectMethod: 114,
  CallStaticObjectMethodV: 115,
  CallStaticObjectMethodA: 116,
  CallStaticBooleanMethod: 117,
  CallStaticBooleanMethodV: 118,
  CallStaticBooleanMethodA: 119,
  CallStaticByteMethod: 120,
  CallStaticByteMethodV: 121,
  CallStaticByteMethodA: 122,
  CallStaticCharMethod: 123,
  CallStaticCharMethodV: 124,
  CallStaticCharMethodA: 125,
  CallStaticShortMethod: 126,
  CallStaticShortMethodV: 127,
  CallStaticShortMethodA: 128,
  CallStaticIntMethod: 129,
  CallStaticIntMethodV: 130,
  CallStaticIntMethodA: 131,
  CallStaticLongMethod: 132,
  CallStaticLongMethodV: 133,
  CallStaticLongMethodA: 134,
  CallStaticFloatMethod: 135,
  CallStaticFloatMethodV: 136,
  CallStaticFloatMethodA: 137,
  CallStaticDoubleMethod: 138,
  CallStaticDoubleMethodV: 139,
  CallStaticDoubleMethodA: 140,
  CallStaticVoidMethod: 141,
  CallStaticVoidMethodV: 142,
  CallStaticVoidMethodA: 143,
  GetStaticFieldID: 144,
  GetStaticObjectField: 145,
  GetStaticBooleanField: 146,
  GetStaticByteField: 147,
  GetStaticCharField: 148,
  GetStaticShortField: 149,
  GetStaticIntField: 150,
  GetStaticLongField: 151,
  GetStaticFloatField: 152,
  GetStaticDoubleField: 153,
  SetStaticObjectField: 154,
  SetStaticBooleanField: 155,
  SetStaticByteField: 156,
  SetStaticCharField: 157,
  SetStaticShortField: 158,
  SetStaticIntField: 159,
  SetStaticLongField: 160,
  SetStaticFloatField: 161,
  SetStaticDoubleField: 162,
  NewString: 163,
  GetStringLength: 164,
  GetStringChars: 165,
  ReleaseStringChars: 166,
  NewStringUTF: 167,
  GetStringUTFLength: 168,
  GetStringUTFChars: 169,
  ReleaseStringUTFChars: 170,
  GetArrayLength: 171,
  NewObjectArray: 172,
  GetObjectArrayElement: 173,
  SetObjectArrayElement: 174,
  NewBooleanArray: 175,
  NewByteArray: 176,
  NewCharArray: 177,
  NewShortArray: 178,
  NewIntArray: 179,
  NewLongArray: 180,
  NewFloatArray: 181,
  NewDoubleArray: 182,
  GetBooleanArrayElements: 183,
  GetByteArrayElements: 184,
  GetCharArrayElements: 185,
  GetShortArrayElements: 186,
  GetIntArrayElements: 187,
  GetLongArrayElements: 188,
  GetFloatArrayElements: 189,
  GetDoubleArrayElements: 190,
  ReleaseBooleanArrayElements: 191,
  ReleaseByteArrayElements: 192,
  ReleaseCharArrayElements: 193,
  ReleaseShortArrayElements: 194,
  ReleaseIntArrayElements: 195,
  ReleaseLongArrayElements: 196,
  ReleaseFloatArrayElements: 197,
  ReleaseDoubleArrayElements: 198,
  GetBooleanArrayRegion: 199,
  GetByteArrayRegion: 200,
  GetCharArrayRegion: 201,
  GetShortArrayRegion: 202,
  GetIntArrayRegion: 203,
  GetLongArrayRegion: 204,
  GetFloatArrayRegion: 205,
  GetDoubleArrayRegion: 206,
  SetBooleanArrayRegion: 207,
  SetByteArrayRegion: 208,
  SetCharArrayRegion: 209,
  SetShortArrayRegion: 210,
  SetIntArrayRegion: 211,
  SetLongArrayRegion: 212,
  SetFloatArrayRegion: 213,
  SetDoubleArrayRegion: 214,
  RegisterNatives: 215,
  UnregisterNatives: 216,
  MonitorEnter: 217,
  MonitorExit: 218,
  GetJavaVM: 219,
  GetStringRegion: 220,
  GetStringUTFRegion: 221,
  GetPrimitiveArrayCritical: 222,
  ReleasePrimitiveArrayCritical: 223,
  GetStringCritical: 224,
  ReleaseStringCritical: 225,
  NewWeakGlobalRef: 226,
  DeleteWeakGlobalRef: 227,
  ExceptionCheck: 228,
  NewDirectByteBuffer: 229,
  GetDirectBufferAddress: 230,
  GetDirectBufferCapacity: 231,
  GetObjectRefType: 232,
};

let unsetWatchPoint = false;
let _addr: NativePointer, _size: number, _conditions: HardwareWatchpointConditions;
let threads: ThreadDetails[];
function installWatchpoint(addr: NativePointer, size: number, conditions: HardwareWatchpointConditions) {
  _addr = addr;
  _size = size;
  _conditions = conditions;
  threads = Process.enumerateThreads();
  Process.setExceptionHandler((e) => {
    if (["breakpoint", "single-step"].includes(e.type)) {
      console.log(`\n[!] ${e.context.pc} tried to "${_conditions}" at ${_addr}`);
      for (const thread of threads) {
        if (thread.id === Process.getCurrentThreadId()) {
          thread.unsetHardwareWatchpoint(0);
          unsetWatchPoint = true;
          return true;
        }
      }
    }
    return false;
  });
  for (const thread of threads) {
    try {
      thread.setHardwareWatchpoint(0, addr, size, conditions);
      console.log(`[*] HardwareWatchpoint set at ${addr} (${thread.id} ${thread.name})`);
    } catch (error) {}
  }
}

function reInstallWatchPoint() {
  for (const thread of threads) {
    try {
      thread.setHardwareWatchpoint(0, _addr, _size, _conditions);
    } catch (error) {}
  }
}

//自动识别map和hashmap，ArrayList
function show_object(obj: any) {
  // var result = "null";
  // if (typeof obj == 'object') {
  //     // 如果返回值是对象，将其转换为字符串
  //     var objString = JSON.stringify(obj);
  //     // console.log('arguments JSON.stringify(obj)==>: ', objString)
  //     // console.log('arguments obj==> ', obj)
  //     // console.log("obj.classtype==> " + obj.$className)  //java.util.Collections$UnmodifiableMap
  //     if (objString.indexOf('java.io.ByteArrayOutputStream') >= 0 ) {
  //         // show_map(obj)
  //         result = show_OutputStream(obj)
  //         // gson_show_hashMap(obj)
  //         if (result != "")
  //             return "show_OutputStream(obj):\n" + result
  //         return result
  //     }
  //     else if (objString.indexOf('[') >= 0) {
  //         var length = obj.length
  //         if (length > 0) {
  //             result = str2hxex(objString)
  //             if (result != "")
  //                 return "str2hxex(obj):\n " + result
  //         }
  //         return result
  //     }
  //     else if (objString.indexOf('java.util.List') >= 0) {
  //         var size = obj.size();
  //         console.log("List size: " + size);
  //         // 遍历 List 并打印每个元素
  //         for (var i = 0; i < size; i++) {
  //             var element = obj.get(i);
  //             console.log("Element " + i + ": " + element);
  //         }
  //     }
  //     else if (objString.indexOf('com.whatsapp.jid.DeviceJid') >= 0 ) {
  //         // show_map(obj)
  //         result = ""
  //         if (obj == null || obj == undefined)
  //             return "show_SharedPreferences(obj):\n" + result
  //         return obj.getRawString()
  //     }
  //     else if (objString.indexOf('android.content.SharedPreferences') >= 0 ) {
  //         // show_map(obj)
  //         result = show_SharedPreferences(obj)
  //         // gson_show_hashMap(obj)
  //         if (result != "")
  //             return "show_SharedPreferences(obj):\n" + result
  //         return result
  //     }
  //     // else if (objString.indexOf('X.9ur') >= 0) {
  //     //     result = str2hxex(JSON.stringify(obj.A02.value))
  //     //     // if (result != "")
  //     //     console.log("X.9ur.A02 " + result, "\nX.9ur.A00 " + obj.A00)
  //     //         // return "str2hxex(obj):\n X.9ur.A02 " + result + "\nX.9ur.A00 " + printArg(obj.A00)
  //     //     // return result
  //     //     return ""
  //     // }
  //     else if (objString.indexOf('X.1xI') >= 0) {
  //         console.log("X.1xI.A00", obj.A00)
  //         console.log("X.1xI.A01", obj.A01)
  //         // console.log("X.1xI.A02", obj.A02)
  //         console.log("X.1xI.A03", obj.A03)
  //         console.log("X.1xI.A04", obj.A04)
  //         console.log("X.1xI.A05", obj.A05)
  //         console.log("X.1xI.A06", obj.A06)
  //         console.log("X.1xI.A07", obj.A07)
  //         console.log("X.1xI.A08", obj.A08)
  //         console.log("X.1xI.A09", obj.A09)
  //         console.log("X.1xI.A0A", obj.A0A)
  //         console.log("X.1xI.A0B", obj.A0B)
  //         return ""
  //     }
  //     else if (objString.indexOf('java.util.LinkedHashMap') >= 0) {
  //         // show_map(obj)
  //         // result = show_LinkedHashMap(obj)
  //         gson_show_hashMap(obj)
  //         if (result != "")
  //             return "show_LinkedHashMap(obj):\n" + result
  //         return result
  //     }
  //     else if (objString.indexOf('java.util.HashMap') >= 0 ) {
  //         // show_map(obj)
  //         result = show_hashMap(obj)
  //         // gson_show_hashMap(obj)
  //         if (result != "")
  //             return "show_hashMap(obj):\n" + result
  //         return result
  //     }
  //                         //"Protobuf"                   "SyncdKey{keyId="            // 二维码                       // 电话参数
  //     else if (objString.indexOf('X.2FZ') >= 0 || objString.indexOf('X.2jR') || objString.indexOf('X.FeS')  >= 0 || objString.indexOf('X.1Sg')  >= 0||objString.indexOf('X.1NP')  >= 0 || objString.indexOf('X.1O5')  >= 0 ||objString.indexOf('X.1Rl')  >= 0 || objString.indexOf('X.1Uc')  >= 0 ||objString.indexOf('CallInfo')  >= 0)  {
  //         // show_map(obj)
  //         if (objString.indexOf('null') >= 0){
  //             return "null"
  //         }
  //         return obj.toString()
  //     }
  //     else if (objString.indexOf('java.lang.Integer') >= 0 ) {
  //         // show_map(obj)
  //         return obj.intValue()
  //     }
  //     else if (objString.indexOf('android.content.SharedPreferences') >= 0 ) {
  //         // show_map(obj)
  //         result = show_SharedPreferences(obj)
  //         // gson_show_hashMap(obj)
  //         if (result != "")
  //             return "show_SharedPreferences(obj):\n" + result
  //         return result
  //     }
  //     else if (objString.indexOf('<instance: android.os.Parcelable, $className:') >= 0) {
  //         // console.log("obj.classtype==> " + obj.$className)
  //         result = show_cast(obj, obj.$className)
  //         if (result != "")
  //             return "obj.toString():\n " + result
  //         return result
  //     }
  //     else if (objString.indexOf('className: java.lang.String') >= 0) {
  //         // console.log('objString Object==>: ', obj.toString())
  //         result = obj.toString()
  //         if (result != "")
  //             return "obj.toString():\n " + result
  //         return result
  //     }
  //     else if (objString.indexOf('java.util.Map' ||
  //         objString.indexOf('java.util.Collections$UnmodifiableMap') >= 0) >= 0 ||
  //         objString.indexOf('java.util.LinkedHashMap') >= 0) {
  //         result = show_map(obj)
  //         if (result != "")
  //             return "show_map(obj):\n " + result
  //         return result
  //     }
  //     else if (objString.indexOf('java.util.byte') >= 0) {
  //         result = show_arrb(obj)
  //         if (result != "")
  //             return "show_arrb(obj):\n " + result
  //         return result
  //     }
  //     else if (objString.indexOf('android.database.sqlite.SQLiteCursor') >= 0) {
  //         // result =
  //         // console.log("SQLiteCursor show_map(obj) ", show_map(obj))
  //         console.log(" SQLiteCursor show_map(obj) ", obj.toString())
  //         if (result != "")
  //             return "show_arrb(obj):\n " + result
  //         return result
  //     }
  //     else if (objString.indexOf('java.util.Arrays$ArrayList') >= 0 ||
  //         objString.indexOf('java.util.Collections$UnmodifiableRandomAccessList') >= 0 ||
  //         objString.indexOf('java.util.ArrayList') >= 0 ) {
  //         var arrays = Java.use('java.util.Arrays')
  //         result = arrays.toString(obj.toArray())
  //         // console.log('content: ' + result);
  //         if (result != "")
  //             return "show_ArrayList(obj):\n " + result
  //         return result
  //     }
  //     else if (objString.indexOf('java.security.Key') >= 0) {
  //         var arrays = Java.use('java.security.Key')
  //         // console.log('java.security.Key.getAlgorithm: ' + obj.getAlgorithm());
  //         // console.log('java.security.Key.getFormat: ' + obj.getFormat());
  //         // console.log('java.security.Key.getEncoded: ' + obj.getEncoded());
  //         // console.log('content: ' + result);
  //         return ""
  //     }
  //     else
  //     {
  //         console.log('obj ', JSON.stringify(obj))
  //     }
  // }
  // else
  // {
  //     console.log('obj ', JSON.stringify(obj))
  // }
}

//=========================== 获取参数类型，参数，OutputStream==================================
function show_OutputStream(output_stream_obj: any) {
  var result = "";
  var OutputStreamCls = Java.use("java.io.ByteArrayOutputStream");
  result = Java.cast(output_stream_obj, OutputStreamCls).toString();
  return result;
}

export function hook_intent() {
  var intentCls = Java.use("android.content.Intent");
  // var testintent = true;
  intentCls["$init"].overload("java.lang.String").implementation = function (name: any) {
    let result = this["$init"](name);
    console.log(`Intent is called: str=${name}`);
    printIntent(this);
    console.log(`Intent result=${result}\n${getJavaStackTraceString()}`);
  };

  intentCls["$init"].overload("java.lang.String", "android.net.Uri").implementation = function (name: any, uri: any) {
    let result = this["$init"](name, uri);
    console.log(`Intent is called: str=${name}, uri=${uri}`);
    printIntent(this);
    console.log(`Intent result=${result}\n${getJavaStackTraceString()}`);
  };

  intentCls["$init"].overload("android.content.Intent").implementation = function (intent: any) {
    let result = this["$init"](intent);
    console.log(`Intent is called: intent=${intent}`);
    printIntent(this);
    console.log(`Intent result=${result}\n${getJavaStackTraceString()}`);
  };

  intentCls["$init"].overload("android.os.Parcel").implementation = function (parcel: any) {
    let result = this["$init"](parcel);
    console.log(`Intent is called: parcel=${parcel}`);
    printIntent(this);
    console.log(`Intent result=${result}\n${getJavaStackTraceString()}`);
  };

  intentCls["$init"].overload("android.content.Context", "java.lang.Class").implementation = function (context: any, cls: any) {
    let result = this["$init"](context, cls);
    console.log(`Intent is called: context=${context}, cls=${cls}`);
    printIntent(this);
    console.log(`Intent result=${result}\n${getJavaStackTraceString()}`);
  };

  intentCls["$init"].overload("android.content.Intent", "int").implementation = function (intent: any, flags: any) {
    let result = this["$init"](intent, flags);
    console.log(`Intent is called: intent=${intent}, flags=${flags}`);
    printIntent(this);
    console.log(`Intent result=${result}\n${getJavaStackTraceString()}`);
  };

  intentCls["$init"].overload("java.lang.String", "android.net.Uri", "android.content.Context", "java.lang.Class").implementation = function (str: any, uri: any, context: any, cls: any) {
    let result = this["$init"](str, uri, context, cls);
    console.log(`Intent is called: str=${str}, uri=${uri}, context=${context}, cls=${cls}`);
    printIntent(this);
    console.log(`Intent result=${result}\n${getJavaStackTraceString()}`);
  };
}

export function printIntent(intent: any) {
  console.log(`Intent is called: intent=${JSON.stringify(intent)}`);
  if (intent != null) {
    // 获取 Action
    var action = intent.getAction();
    console.log("[*] Action: " + (action ? action : "null"));

    // 获取 Data
    var data = intent.getData();
    console.log("[*] Data: " + (data ? data.toString() : "null"));

    // 获取 Categories
    var categories = intent.getCategories();
    console.log("[*] Categories: " + (categories ? categories.toString() : "null"));

    // 获取 Extras
    var extras = intent.getExtras();
    if (extras) {
      var keys = extras.keySet();
      var iterator = keys.iterator();
      while (iterator.hasNext()) {
        var key = iterator.next();
        var value = extras.get(key);
        console.log("[*] Extra: " + key + " = " + value);
      }
    } else {
      console.log("[*] Extras: null");
    }

    // 获取 Component
    var component = intent.getComponent();
    console.log("[*] Component: " + (component ? component.toString() : "null"));

    // 获取 Flags
    var flags = intent.getFlags();
    console.log("[*] Flags: " + flags + " (0x" + flags.toString(16) + ")");

    // 获取 Type
    var type = intent.getType();
    console.log("[*] Type: " + (type ? type : "null"));

    // 获取 Package
    var packageName = intent.getPackage();
    console.log("[*] Package: " + (packageName ? packageName : "null"));
  }
}

// hook指定重载函数 应对重载混淆最佳
// export function hook_overloads_fun(cls_name:any, method_name:any) {
//     // console.log("-------------------------------- hook_overloads_fun() hook指定函数 --------------------------")
//     console.log("hook method_name ==> ", cls_name + "." + method_name)
//     var obj = Java.classFactory.use(cls_name)

//     if (obj != undefined) {
//         // console.log("obj ==> ", obj)
//         var method = obj[method_name];
//         if (!method) {
//             console.log("no mothod return ", method_name)
//             return;
//         }

//         // console.log("find===> ", m.getDeclaringClass().getName() + '.' + name)

//         var overloads = method.overloads;
//         console.log("所有的重载方法 ==>", overloads)

//         for (var overload of overloads) {
//             // console.log("[+] overload ==> ", overload)
//             // 打印参数类型 2
//             var proto = getArg_type(overload)
//             // console.log("[+] proto ==> ", proto)
//             //重载操作
//             // console.log("[+] hooking==> ", cls_name + '.' + method_name, getArg_type(overload))

//             overload.implementation = function () {
//                 var ret;
//                 if(method_name == "nOnResume")
//                 {
//                     console.log("[+] nOnResume Close")
//                     return
//                 }
//                 if(method_name == "run" && cls_name == "X.3QS"){
//                     var instance = this
//                     console.log("[+] X.3QS run", instance.A01)
//                     if(instance.A01 != null){
//                         // console.log("[+] X.3QS run", instance.A01.A02.value)
//                         var x7L4_calss = Java.use("X.7L4");
//                         var x7L4 = Java.cast(instance.A01, x7L4_calss)
//                         x7L4.A02.value = "123123123123"
//                     }
//                     // var keyBytes = secretKey.getEncoded();

//                 }
//                 if(cls_name == "java.lang.String" && method_name =="format"){
//                     if(arguments[0] == "%s,%s,%s,%s,%s")
//                         {

//                         // var securitykey = Java.use("java.security.Key");
//                         // var KeyGenerator = Java.use("javax.crypto.KeyGenerator");
//                         // var keyGen = KeyGenerator.getInstance("HmacSHA256");
//                         // var secretKey = keyGen.generateKey();
//                         // // console.log(secretKey.$className);
//                         // secretKey = Java.cast(secretKey, securitykey)
//                         // var keyBytes = secretKey.getEncoded();

//                         // 用下面的就行
//                         // const randomBytes = new Uint8Array(32);
//                         // for (let i = 0; i < randomBytes.length; i++) {
//                         //     randomBytes[i] = Math.floor(Math.random() * 256);
//                         // }
//                         // var Base64 = Java.use('android.util.Base64');
//                         // var base64Random = Base64.encodeToString(Java.array('byte',randomBytes), 2)

//                         // // 分割字符串并替换第四段
//                         // console.log("[Set QRCode]", arguments[1][3], "==>", base64Random)
//                         // arguments[1][3] = base64Random;

//                         console.log("[QRCode]", show_object(arguments[1]))
//                         return this[method_name].apply(this, arguments);
//                     }
//                     else{

//                         return this[method_name].apply(this, arguments);
//                     }
//                 }
//                 // if (cls_name == "X.0x0" && method_name =="A0b"){
//                 //     var objString = JSON.stringify(arguments[0])
//                 //     if (objString.indexOf("X.2jR") >= 0 ) {
//                 //         console.log("[SyncdKey]", show_object(arguments[0]))
//                 //         return this[method_name].apply(this, arguments);
//                 //     }
//                 //     else{

//                 //         return this[method_name].apply(this, arguments);
//                 //     }
//                 // }

//                 // Hook_Get_wa_key()

//                 //console.log("[+] 当前调用重载方法==> ", overload)
//                 // 打印调用方法
//                 console.log("[+] hooking==> ", cls_name + '.' + method_name + proto)

//                 // 打印参数 2
//                 var buff = ""
//                 var i = 0;
//                 console.log("    arguments.len: ", arguments.length)
//                 for (var arg of arguments) {
//                     // console.log("    Argv[" + i + "]", arg)
//                     // console.log("    Args className==>  ", typeof arg)
//                     if (arg !== null && arg !== undefined) {
//                         //console.log("[+] Args className==>  ", typeof arg)
//                         var value = ""
//                         value = printArg(arg)

//                         if (value != "") {

//                             buff += "    Argv[" + i + "] " + value + "\n"
//                         }
//                         else
//                             buff += "    Argv[" + i + "] " + arg.toString + "\n"
//                     }
//                     console.log("    Argv[" + i + "]", value)
//                     i++;
//                 }

//                 // 执行获取返回值
//                 ret = this[method_name].apply(this, arguments);

//                 // 获取返回值类型
//                 var returnType = typeof ret
//                 // console.log('    ' + cls_name + "[ " + overload + " ]" + ' Return Value Type:', returnType);
//                 // console.log('[+] ' + cls_name + "[ " + overload + " ]" + ' Return Value:', ret);

//                 // show_arrb(ret)
//                 // console.log("Return : ", bytes2Hex(obj))
//                 // console.log("    Return printArg(ret) : ", show_object(ret))

//                 // console.log("    Return : ", ret)
//                 if (ret !== null && ret !== undefined && returnType !== undefined) {
//                     // console.log("ret.classtype==> " + ret.$className)
//                    console.log("    Return (ret) : ", show_object(ret))
//                 }
//                 else{
//                     console.log("    Return : ", ret)
//                 }

//                 console.log("\n")
//                 return ret

//             }
//         }

//     }
//     // console.log("-------------------------------- hook_overloads_fun() end--------------------------")
// }

export function gzipDecode(encodedByte: any) {
  var ByteArrayInputStreamCls = Java.use("java.io.ByteArrayInputStream");
  var byteArrayInputStream = ByteArrayInputStreamCls.$new(encodedByte);
  var GZIPInputStreamCls = Java.use("java.util.zip.GZIPInputStream");
  var gzipInputStream = GZIPInputStreamCls.$new(byteArrayInputStream);
  var byteArrayOutputStream = Java.use("java.io.ByteArrayOutputStream").$new();

  var arr = new Array(1024).fill(0);
  var bytes = Java.array("byte", arr);

  var readlen = 0;
  try {
    var inputStream = Java.cast(gzipInputStream, Java.use("java.io.InputStream"));
    while ((readlen = inputStream.read(bytes)) > 0) {
      byteArrayOutputStream.write(bytes, 0, readlen);
    }
  } catch (e) {
    console.log(TAG, e);
  }

  return byteArrayOutputStream.toByteArray();
}

export function getRealClass(obj: any) {
  return Java.cast(obj, Java.use("java.lang.Object")).getClass();
}

export function callMethod(obj: any, name: string) {
  var ret = null;

  var method = obj.getClass().getDeclaredMethod(name);
  method;

  return ret;
}

// @ts-ignore
export function getFieldValue(obj: any, name: string) {
  var value = null;
  Java.perform(function () {
    var objClass = getRealClass(obj);
    for (; objClass !== null; objClass = objClass.getSuperclass()) {
      try {
        var field = objClass.getDeclaredField(name);

        if (field != null) {
          field.setAccessible(true);
          value = field.get(obj);
          console.log("[Field Name]\t" + field.getName() + "\t[Field Value]\t" + field.get(obj));
          break;
        }
      } catch (error) {
        // console.log("[-] [getFieldValue] " + error);
      }
    }
  });
  return value;
}

/**
 * 打赢对象所属类的所有方法
 * @param obj
 * @returns
 */
export function printMethods(obj: any): string[] {
  var strFuncs: string[] = [];
  Java.perform(function () {
    var objClass = getRealClass(obj);

    for (; objClass !== null; objClass = objClass.getSuperclass()) {
      var methods = objClass.getDeclaredMethods();
      for (var i = 0; i < methods.length; i++) {
        var method = methods[i];

        var modifierString = getModifierString(method.getModifiers());
        var methodName = method.getName();
        var params = method.getParameterTypes();
        var retType = method.getReturnType().getName(); // method.getGenericReturnType().getName();
        var paramTypes = params
          .map(function (t: any) {
            return t.getName();
          })
          .join(", ");

        var methodString = modifierString + " " + retType + " " + methodName + "(" + paramTypes + ");";

        strFuncs.push(methodString);
      }
    }
  });
  return strFuncs;
}

/**
 * 使用 libxdl 和 libxunwind 打印堆栈
 *
 */
export function get_stack(modpath: string) {
  var pid = Process.id;
  Module.load(modpath + "/libxdl.so");
  var md = Module.load(modpath + "/libxunwind.so");
  // var md = Module.load("/data/data/cn.com.njcb.android.mobilebank/files/libxunwind.so");

  var func_ptr = md.findExportByName("xunwind_cfi_get");
  // var open_ptr = Module.findExportByName("libc.so", "open");
  // var errno_ptr = Module.findExportByName("libc.so", "__errno")
  console.log("xunwind_cfi_get: " + func_ptr); // + " open: " + open_ptr + " __errno: " + errno_ptr);
  if (func_ptr) {
    //  && open_ptr && errno_ptr)
    var xunwind_cfi_get = new NativeFunction(func_ptr, "pointer", ["int", "int", "pointer", "pointer"]);
    // var open = new NativeFunction(open_ptr, 'int', ['pointer', 'int', 'uint']);
    // var errno = new NativeFunction(errno_ptr, 'pointer', [])
    // var filePath = "/data/data/cn.com.njcb.android.mobilebank/files/stack.log";

    // var pathptr = Memory.alloc(filePath.length + 1);
    // pathptr.writeUtf8String(filePath);
    // console.log(TAG, "save path: " + pathptr.readUtf8String())
    // const O_CREAT = 0x0100
    // const O_RDWR = 0x0002
    // const S_IRWXU = 0x00700
    // const S_IRWXG = 0x00070
    // const S_IRWXO = 0x00007
    // var fd = open(pathptr, O_RDWR | O_CREAT, S_IRWXU | S_IRWXG | S_IRWXO);
    // if (fd == -1)
    // {
    //     console.log("err: " + errno().readInt());
    // }
    // console.log("fd: ", fd);
    console.log("starting dump thread...");
    var buf = xunwind_cfi_get(pid, -2, ptr(0), ptr(0));

    console.log("dump thread over.");
    return buf;
  }
  return null;
}

export function printField(obj: any) {
  var strFields: any = [];
  Java.perform(function () {
    var objClass = getRealClass(obj);

    for (; objClass !== null; objClass = objClass.getSuperclass()) {
      var fields = objClass.getDeclaredFields();
      for (var i = 0; i < fields.length; i++) {
        var field = fields[i];
        field.setAccessible(true);

        var modifierString = getModifierString(field.getModifiers());
        var fieldClass = field.getType().getName();
        var fieldName = field.getName();
        var fieldValue = field.get(obj);

        if (fieldValue != null) {
          var fieldValueString = null;
          try {
            if (fieldClass == "java.util.List" || fieldClass == "java.util.ArrayList") {
              fieldValueString = enumLists(fieldValue);
            } else if (fieldClass == "java.util.HashMap" || fieldClass == "java.util.Map") {
              try {
                // fieldValueString = enumMaps(fieldValue);
                fieldValueString = fieldValue.toString();
              } catch (e) {
                try {
                  fieldValueString = fieldValue.toString();
                } catch (error) {
                  fieldValueString = JSON.stringify(fieldValue);
                }
              }
            } else if (fieldClass == "[B") {
              // var byteArray = Java.cast(fieldValue, Java.use("[B"));
              // // @ts-ignore
              // var result = Java.array('byte', byteArray);
              fieldValueString = byteToHexString(fieldValue);
            } else {
              try {
                fieldValueString = fieldValue.toString();
              } catch (e) {
                fieldValueString = JSON.stringify(fieldValue);
              }
            }
          } catch (e) {
            console.log(e);
            fieldValueString = JSON.stringify(fieldValue);
          }
        }
        var fieldString = modifierString + " " + fieldClass + " " + fieldName + " = " + fieldValueString;
        strFields.push(fieldString);
      }
    }
  });
  return strFields;
}

function getModifierString(modifiers: any) {
  var modifierStr = "";

  if (Java.use("java.lang.reflect.Modifier").isPublic(modifiers)) {
    modifierStr = "public";
  } else if (Java.use("java.lang.reflect.Modifier").isPrivate(modifiers)) {
    modifierStr = "private";
  } else if (Java.use("java.lang.reflect.Modifier").isProtected(modifiers)) {
    modifierStr = "protected";
  }

  if (Java.use("java.lang.reflect.Modifier").isStatic(modifiers)) {
    modifierStr += " static";
  }

  if (Java.use("java.lang.reflect.Modifier").isFinal(modifiers)) {
    modifierStr += " final";
  }

  return modifierStr;
}

function getJnvFunctionPtr() {}

/**
 * jni 使用 jclass 获取 class name
 * @param jclz jclass
 */
export function getClassNameByjclass(jnienv: any, jclz: any) {
  var name: String | null = null;

  Java.performNow(function () {
    // console.log(TAG, "[+] getClassNameByjclass step 1");
    var env = Java.vm.getEnv();
    var handlePointer = ptr(env.handle).readPointer();
    var addrCallObjectMethod = handlePointer.add(jni_struct_array["CallObjectMethod"] * Process.pointerSize).readPointer();
    var addrGetObjectClass = handlePointer.add(jni_struct_array["GetObjectClass"] * Process.pointerSize).readPointer();
    var addrAllocObject = handlePointer.add(jni_struct_array["AllocObject"] * Process.pointerSize).readPointer();
    var addrGetMethodID = handlePointer.add(jni_struct_array["GetMethodID"] * Process.pointerSize).readPointer();
    var addrGetStringUTFChars = handlePointer.add(jni_struct_array["GetStringUTFChars"] * Process.pointerSize).readPointer();
    var addrReleaseStringUTFChars = handlePointer.add(jni_struct_array["ReleaseStringUTFChars"] * Process.pointerSize).readPointer();
    var funcCallObjectMethod = null;
    var funcGetObjectClass = null;
    var funcAllocObject = null;
    var funcGetMethodID = null;
    var funcGetStringUTFChars = null;
    var funcReleaseStringUTFChars = null;
    // console.log(TAG, "[+] getClassNameByjclass step 2");

    if (addrCallObjectMethod != null && addrGetObjectClass != null) {
      funcCallObjectMethod = new NativeFunction(addrCallObjectMethod, "pointer", ["pointer", "pointer", "pointer"]);
      // void* art::JNI<true>::GetObjectClass(_JNIEnv *, _jobject *)
      funcGetObjectClass = new NativeFunction(addrGetObjectClass, "pointer", ["pointer", "pointer"]);
      // void* art::JNI<false>::AllocObject(_JNIEnv *, _jclass *)
      funcAllocObject = new NativeFunction(addrAllocObject, "pointer", ["pointer", "pointer"]);
      //
      funcGetMethodID = new NativeFunction(addrGetMethodID, "pointer", ["pointer", "pointer", "pointer", "pointer"]);
      funcGetStringUTFChars = new NativeFunction(addrGetStringUTFChars, "pointer", ["pointer", "pointer", "pointer"]);
      //
      funcReleaseStringUTFChars = new NativeFunction(addrReleaseStringUTFChars, "void", ["pointer", "pointer", "pointer"]);

      // console.log(TAG, "[+] getClassNameByjclass step 3");
    }

    if (funcCallObjectMethod != null && funcGetObjectClass != null && funcAllocObject != null && funcGetMethodID != null && funcGetStringUTFChars != null && funcReleaseStringUTFChars != null) {
      // console.log(TAG, "[+] funcCallObjectMethod: " + funcCallObjectMethod + " funcGetObjectClass: " + funcGetObjectClass);
      var clz_obj = funcAllocObject(jnienv, jclz);

      var getClassMethodID = funcGetMethodID(jnienv, jclz, Memory.allocUtf8String("getClass"), Memory.allocUtf8String("()Ljava/lang/Class;"));
      var clz_obj2 = funcCallObjectMethod(jnienv, clz_obj, getClassMethodID);

      var classClass = funcGetObjectClass(jnienv, clz_obj2);

      var getNameMethodID = funcGetMethodID(jnienv, classClass, Memory.allocUtf8String("getName"), Memory.allocUtf8String("()Ljava/lang/String;"));
      var className = funcCallObjectMethod(jnienv, clz_obj2, getNameMethodID);

      var classNamePtr = funcGetStringUTFChars(jnienv, className, ptr(0));
      name = classNamePtr.readCString();
      // console.log(TAG, "classNameCStr: " + name)
      funcReleaseStringUTFChars(jnienv, className, classNamePtr);
    } else {
      console.log(TAG, "[-] jni Method init fail");
    }
  });

  return name;
}

export function hook_registerNativeV1() {
  Java.performNow(function () {
    var env = Java.vm.getEnv();
    var handlePointer = ptr(env.handle).readPointer();
    // console.log(TAG, '[+] handlePointer:' + handlePointer)
    var nativePointer = handlePointer.add(jni_struct_array["RegisterNatives"] * Process.pointerSize).readPointer();
    // console.log(TAG, '[+] registerNative:' + nativePointer)

    //    jint        (*RegisterNatives)(JNIEnv*, jclass, const JNINativeMethod*, jint);
    Interceptor.attach(nativePointer, {
      onEnter: function (args) {
        var nativeMethods = args[2];
        var nativeMethodCount = Number(args[3]);
        console.log(TAG, "[+] RegisterNative: class = " + getClassNameByjclass(args[0], args[1]) + "; Method Count: " + args[3]);
        for (var i = 0; i < nativeMethodCount; i++) {
          var pMethodName = nativeMethods.add(Process.pointerSize * 3 * i).readPointer();
          var sMethodName = pMethodName.readCString();
          var pMethodSignature = nativeMethods.add(Process.pointerSize * 3 * i + Process.pointerSize).readPointer();
          var sMethodSignature = pMethodSignature.readCString();
          var pMethodAddr = nativeMethods.add(Process.pointerSize * 3 * i + Process.pointerSize * 2).readPointer();
          var Module = Process.getModuleByAddress(pMethodAddr);

          console.log(TAG, "[+] RegisterNative: MethodName = " + sMethodName + "; MethodSignature = " + sMethodSignature + "; MethodAddr = " + pMethodAddr.sub(Module.base).toString(16) + "; Module = " + Module.name);
        }
      },
    });
  });
}

export function utf8ByteToUnicodeStr(utf8Bytes: any) {
  var unicodeStr = "";
  for (var pos = 0; pos < utf8Bytes.length; ) {
    var flag = utf8Bytes[pos];
    var unicode = 0;
    if (flag >>> 7 === 0) {
      unicodeStr += String.fromCharCode(utf8Bytes[pos]);
      pos += 1;
    } else if ((flag & 0xfc) === 0xfc) {
      unicode = (utf8Bytes[pos] & 0x3) << 30;
      unicode |= (utf8Bytes[pos + 1] & 0x3f) << 24;
      unicode |= (utf8Bytes[pos + 2] & 0x3f) << 18;
      unicode |= (utf8Bytes[pos + 3] & 0x3f) << 12;
      unicode |= (utf8Bytes[pos + 4] & 0x3f) << 6;
      unicode |= utf8Bytes[pos + 5] & 0x3f;
      unicodeStr += String.fromCharCode(unicode);
      pos += 6;
    } else if ((flag & 0xf8) === 0xf8) {
      unicode = (utf8Bytes[pos] & 0x7) << 24;
      unicode |= (utf8Bytes[pos + 1] & 0x3f) << 18;
      unicode |= (utf8Bytes[pos + 2] & 0x3f) << 12;
      unicode |= (utf8Bytes[pos + 3] & 0x3f) << 6;
      unicode |= utf8Bytes[pos + 4] & 0x3f;
      unicodeStr += String.fromCharCode(unicode);
      pos += 5;
    } else if ((flag & 0xf0) === 0xf0) {
      unicode = (utf8Bytes[pos] & 0xf) << 18;
      unicode |= (utf8Bytes[pos + 1] & 0x3f) << 12;
      unicode |= (utf8Bytes[pos + 2] & 0x3f) << 6;
      unicode |= utf8Bytes[pos + 3] & 0x3f;
      unicodeStr += String.fromCharCode(unicode);
      pos += 4;
    } else if ((flag & 0xe0) === 0xe0) {
      unicode = (utf8Bytes[pos] & 0x1f) << 12;
      unicode |= (utf8Bytes[pos + 1] & 0x3f) << 6;
      unicode |= utf8Bytes[pos + 2] & 0x3f;
      unicodeStr += String.fromCharCode(unicode);
      pos += 3;
    } else if ((flag & 0xc0) === 0xc0) {
      //110
      unicode = (utf8Bytes[pos] & 0x3f) << 6;
      unicode |= utf8Bytes[pos + 1] & 0x3f;
      unicodeStr += String.fromCharCode(unicode);
      pos += 2;
    } else {
      unicodeStr += String.fromCharCode(utf8Bytes[pos]);
      pos += 1;
    }
  }
  return unicodeStr;
}

export function uuid() {
  var s = [];
  var hexDigits = "0123456789abcdef";
  for (var i = 0; i < 36; i++) {
    s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
  }
  s[14] = "4"; // bits 12-15 of the time_hi_and_version field to 0010
  var clockSeqHi = parseInt(s[19], 16);
  clockSeqHi = (clockSeqHi & 0x3) | 0x8;
  s[19] = clockSeqHi.toString(16);
  s[8] = s[13] = s[18] = s[23] = "-";

  var uuid = s.join("");

  // 去掉 “-”
  // uuid = uuid.split("-").join("");
  return uuid;
}

export function stringToByte(str: any) {
  var javaString = Java.use("java.lang.String");
  var bytes = [];
  bytes = javaString.$new(str).getBytes();
  return bytes;
}

export function byteToString(byte: any) {
  var javaString = Java.use("java.lang.String");
  return javaString.$new(byte);
}

/**
 *
 * @param bytes byte[] 数组
 * @description 将 byte[] 转换为十六进制字符串
 * @example
 * var bytes = [0x01, 0x02, 0x03, 0x04];
 * var hexString = byteToHexString(bytes);
 * console.log(hexString); // 输出: "01 02 03 04"
 * @returns
 */
export function byteToHexString(bytes: any) {
  let bytesCls = Java.use("[B");
  var byteValues = [];

  // 必须转一下，不然 java.lang.Object 传过来的 [B 类型读不出来
  if (bytesCls.class.isInstance(bytes)) {
    bytes = Java.cast(bytes, Java.use("[B"));
    var ArrayClass = Java.use("java.lang.reflect.Array");
    var length = ArrayClass.getLength(bytes);

    for (var i = 0; i < length; i++) {
      var byteValue = ArrayClass.get(bytes, i);
      byteValues.push(byteValue);
    }
  } else {
    return "";
  }

  if (byteValues == null || byteValues.length == 0) {
    return "";
  }
  var hexArray = "0123456789ABCDEF";
  var hexChars = [];
  for (var j = 0; j < byteValues.length; j++) {
    var v = byteValues[j] & 0xff;
    hexChars[j * 3] = hexArray[v >>> 4];
    hexChars[j * 3 + 1] = hexArray[v & 0x0f];
    hexChars[j * 3 + 2] = " ";
  }
  // 移除最后一个空格
  if (hexChars.length > 0) {
    hexChars.pop();
  }
  return Java.use("java.lang.String").$new(hexChars);
}

export function enableWebviewDebug() {
  Java.perform(function () {
    var Webview = Java.use("android.webkit.WebView");
    Webview.loadUrl.overload("java.lang.String").implementation = function (url: any) {
      // // console.log("\n[+]Loading URL from", url);
      // console.log(Java.use("android.util.log").getStackTraceString(Java.use("java.lang.Throwable").$new()));
      // console.log(Java.use("android.util.Log").getStackTraceString(Java.use("java.lang.Exception").$new()));
      console.log("[+]Setting the value of setWebContentsDebuggingEnabled() to TRUE");
      this.setWebContentsDebuggingEnabled(true);
      this.loadUrl.overload("java.lang.String").call(this, url);
    };
  });
}

/**
 * 解压 zip 压缩过的 byte[]
 * @param compressedBytes 压缩的 byte[]
 * @returns
 */
export function inflaterByteArray(compressedBytes: any) {
  var ByteArrayInputStream = Java.use("java.io.ByteArrayInputStream");
  var bais = ByteArrayInputStream.$new(compressedBytes);

  var InflaterInputStream = Java.use("java.util.zip.InflaterInputStream");
  var inflaterInputStream = InflaterInputStream.$new(bais);

  var ByteArrayOutputStream = Java.use("java.io.ByteArrayOutputStream");
  var baos = ByteArrayOutputStream.$new();

  var buffer = Java.array("byte", Array(4096).fill(0));
  var readMethod = inflaterInputStream.read.overload("[B");
  while (true) {
    var len = readMethod.call(inflaterInputStream, buffer);
    if (len == -1) break;
    baos.write(buffer, 0, len);
  }

  var result = baos.toByteArray();
  // 转成 JS 数组
  var resultArray = [];
  for (var i = 0; i < result.length; i++) {
    resultArray.push(result[i]);
  }

  // 关闭流
  baos.close();
  inflaterInputStream.close();
  bais.close();

  return resultArray;
  // 输出解压后的数据
  console.log("解压后数据长度: " + resultArray.length);
  // 如需输出内容，可用 base64 或 hex
  console.log("解压后内容: " + resultArray);
}

/**
 * 封装：读取 InputStream 内容但不消耗，并返回新流和内容
 * @param inputStream
 * @returns
 */
export function readInputStreamWithoutConsuming(inputStream: any) {
  var ByteArrayOutputStream = Java.use("java.io.ByteArrayOutputStream");
  var ByteArrayInputStream = Java.use("java.io.ByteArrayInputStream");
  var buffer = Java.array("byte", Array(4096).fill(0));
  var baos = ByteArrayOutputStream.$new();
  var readMethod = inputStream.read.overload("[B");
  while (true) {
    var len = readMethod.call(inputStream, buffer);
    if (len == -1) break;
    baos.write(buffer, 0, len);
  }
  var allBytes = baos.toByteArray();
  var newInputStream = ByteArrayInputStream.$new(allBytes);
  return { newInputStream: newInputStream, content: allBytes };
}

export function getJavaStackTraceString() {
  var stackRead;
  Java.perform(() => {
    stackRead = Java.use("android.util.Log").getStackTraceString(Java.use("java.lang.Throwable").$new()).toString();
  });
  return stackRead;
}

// export function enableWebviewDebug()
// {
//     Java.perform(function ()
//     {

//         var WebView = Java.use("android.webkit.WebView");

//         WebView.setWebContentsDebuggingEnabled.overload("boolean").implementation = function (s:any) {
//         // send(s.toString());
//         console.log("webview hook")
//         // this.loadUrl.overload("java.lang.String").call(this, s);
//         // console.log(this.)
//         this.setWebContentsDebuggingEnabled(true)

//         };

//     });
// }

// _dl__ZN6soinfo17call_constructorsEv
// Module.getExportByName("linker64", "__dl__ZN6soinfo17call_constructorsEv")
/**
 *
 * @param offset_of_call_constructors call_constructors 的 address
 * @param hook_infos
 * @returns
 */
export function hook_callConstructors(offset_of_call_constructors: number, hook_infos: { so_name: string; onEnter_hook_func?: (module: Module) => void | undefined; onLeave_hook_func?: (module: Module) => void | undefined }[] | null) {
  var pcall_constructors = ptr(0);
  var module_base_linker = null;
  if (Process.arch == "arm") {
    module_base_linker = Module.findBaseAddress("linker");
    pcall_constructors = pcall_constructors.add(1);
  } else if (Process.arch == "arm64") {
    module_base_linker = Module.findBaseAddress("linker64");
  }

  if (module_base_linker == null) {
    console.log(TAG, "[-] didn't find linker!!!\n");
    return;
  }

  pcall_constructors = module_base_linker.add(offset_of_call_constructors).add(pcall_constructors);
  console.log(TAG, Process.arch + "\tLinker addr: " + module_base_linker + "\tFind CallConstructors: " + pcall_constructors + "\n");
  Interceptor.attach(pcall_constructors, {
    onEnter: function (args) {
      // console.log(hexdump(args[0]));

      var md: Module | null = null;
      if (Process.arch == "arm") {
        var md_name = args[0].readCString();
        if (md_name != null) {
          md = Process.findModuleByName(md_name);
        } else {
          const SOINFO_NAME_LEN = 128;
          var offset_of_module_addr = args[0]
            .add(SOINFO_NAME_LEN)
            .add(Process.pointerSize * 4)
            .readPointer();
          md = Process.findModuleByAddress(offset_of_module_addr);
        }
      } else if (Process.arch == "arm64") {
        var base = args[0].add(Process.pointerSize * 2).readPointer();
        md = Process.findModuleByAddress(base);
      }

      if (md != null) {
        console.log(TAG, "soinfo.name: " + md.name + ", soinfo.base: " + md.base + ", soinfo.size: " + md.size + "\n");
        if (hook_infos != null) {
          // @ts-ignore
          const hook_info = hook_infos.find((info) => info.so_name === md.name);
          if (hook_info) {
            this.hook_info = hook_info;
            this.md = md;
            console.log(TAG, "soinfo.name: " + md.name + ", soinfo.base: " + md.base + ", soinfo.size: " + md.size + "\n");
            if (hook_info.onEnter_hook_func) {
              hook_info.onEnter_hook_func(md);
            }
          }
        }
      }
    },
    onLeave: function (ret) {
      if (this.hook_info && this.md) {
        if (this.hook_info.onLeave_hook_func) {
          this.hook_info.onLeave_hook_func(this.md);
        }
      }
    },
  });
}

export function initializeNativeFunction(fname: string, retType: NativeFunctionReturnType, argTypes: NativeFunctionArgumentType[]) {
  const p = Module.findExportByName(null, fname);
  if (p !== null) {
    return new NativeFunction(p, retType, argTypes);
  }
  return null;
}

export function fopen(filePath: string, perm: string) {
  const fopenImpl = initializeNativeFunction("fopen", "pointer", ["pointer", "pointer"]);
  const filePathPtr = Memory.allocUtf8String(filePath);
  const p = Memory.allocUtf8String(perm);
  if (fopenImpl) {
    //@ts-ignore
    return fopenImpl(filePathPtr, p);
  }
  console.log(TAG, "didn't find fopen!");
  return NULL;
}

export function getStackTraceString(context: any, tab: any) {
  var tabstr = "";
  for (var i = 0; i < tab; i++) {
    tabstr += " ";
  }
  var traces = Thread.backtrace(context, Backtracer.FUZZY);
  return traces
    .map(function (curval, idx, arr) {
      var mod = Process.findModuleByAddress(curval);
      let ret: any = {};
      if (!mod) {
        ret.name = "null";
        ret.base = "0x00000000";
        ret.offs = "0x" + curval.toString(16).toUpperCase();
      } else {
        ret.name = mod.name;
        ret.base = "0x" + mod.base.toString(16).toUpperCase();
        ret.offs = "0x" + curval.sub(mod.base).toString(16).toUpperCase();
      }
      return JSON.stringify(ret);
    })
    .join("\n" + tabstr);
}

export function patch_exit(md: Module) {
  const pattern = "28 10 80 D2 01 00 00 D4";
  // console.log(hexdump(md.base.add(0x323f0)))

  // console.log('md:\n' + JSON.stringify(md));
  const results = Memory.scanSync(md.base, md.size, pattern); // todo: 可能扫到不可访问的地址
  results.forEach((item, index) => {
    const maxPatchSize = 8; // Do not write out of bounds, may be a temporary buffer!
    Memory.patchCode(item.address, maxPatchSize, (code) => {
      console.log(TAG, "[+]\t patch exit svc: " + item.address);
      const cw = new Arm64Writer(code, { pc: item.address });
      cw.putNop();
      cw.putNop();
      cw.flush();
    });
  });
}

// todo: TypeError: cannot read property 'getApplicationContext' of null
export function getApkFilePath() {
  var dir: string = "";
  if (Java.available) {
    Java.performNow(function () {
      var currentApplication = Java.use("android.app.ActivityThread").currentApplication();
      dir = currentApplication.getApplicationContext().getFilesDir().getPath();
    });
  }

  return dir;
}

/**
 * hook 某地址，打印当前地址的 CpuContext
 * @param addr
 * @returns -1 | 0
 */
export function printSpecificAddrCpuContext(tag: string, addr: NativePointer) {
  if (addr == null) {
    console.log(`[${tag}]`, "addr is null");
    return -1;
  }

  Interceptor.attach(addr, {
    onEnter: function (args) {
      console.log(`[${tag}]`, JSON.stringify(this.context));
    },
  });
  return 0;
}

// 用于 dump rw- 内存段
export function dumpMemoryRanges(prefix: string, outputDir = "/data/local/tmp") {
  const ranges = Process.enumerateRanges({
    protection: "rw-",
    coalesce: false,
  });
  ranges.forEach((r) => {
    try {
      const fname = `${outputDir}/${prefix}_${r.base.toString()}_${r.base.add(r.size)}_mem.bin`;
      dumpMemory(r.base, r.size, fname);
    } catch (error) {
      console.error(`[-]\tFailed dump ${r.base}:`, error);
    }
  });
}

/**
 * 简单附加到该地址，输出该地址的信息
 * @param offset so 的偏移
 * @param md_name 模块名字
 */
export function confirmAddress(offset: NativePointer, md_name: string) {
  var md = Process.findModuleByName(md_name);
  if (md == null) {
    console.log(TAG, "[-]", `couldn't find ${offset} in ${md_name}`);
    return;
  }
  var fun_ptr = md.base.add(offset);
  Interceptor.attach(fun_ptr, {
    onEnter: function (args) {
      console.log(`${TAG}\t${md_name}: ${offset} -> ${JSON.stringify(this.context)} \n${getStackTraceString(this.context, 4)}}`);
      // getStackTraceString(this.context, 4);
    },
  });
}

export function dumpThreadRegs(prefix: string, cpu_context: CpuContext, outputDir = "/data/local/tmp") {
  const json = JSON.stringify(cpu_context, null, 2);
  var filePath = "";

  filePath = `${outputDir}/${prefix}_regs.json`;

  console.log(`${filePath}`);
  const f = new File(filePath, "w");
  f.write(json);
  f.flush();
  f.close();
  console.log(`📝 Saved ${cpu_context.pc} register context: ${filePath}`);
}

function createApplicationContextInner(): Promise<Java.Wrapper<{}>> {
  return new Promise((resolve) => {
    var Handler = Java.use("android.os.Handler");
    const HCallback = Java.use("android.os.Handler$Callback");

    var Message = Java.use("android.os.Message");
    var ActivityThread = Java.use("android.app.ActivityThread");
    var Looper = Java.use("android.os.Looper");

    var MyCallback: Java.Wrapper<{}> | null = null;

    // 定义一个回调来拦截 handleMessage
    Java.perform(() => {
      MyCallback = Java.registerClass({
        name: "com.example.MyCallback",
        implements: [HCallback],
        methods: {
          handleMessage(msg) {
            // console.log('Message what: ' + msg.what.value);
            if (msg.what.value === 1) {
              var currentApplication = ActivityThread.currentApplication();

              var context = currentApplication.getApplicationContext();
              // console.log(TAG, "context: " + JSON.stringify(context))
              resolve(Java.retain(context));
              return true;
            }
            return false;
          },
        },
      });

      if (MyCallback != null) {
        Java.scheduleOnMainThread(() => {
          var myCallback = (MyCallback as Java.Wrapper<{}>).$new();
          var mainLooper = Looper.getMainLooper();
          var handler = Handler.$new(mainLooper, myCallback);
          var message = handler.obtainMessage(1);
          handler.sendMessage(message);
        });
      } else {
        console.log("register callback failed");
      }
    });
  });
}

var gContext: Java.Wrapper<{}> | null = null;
export async function createApplicationContext() {
  if (gContext == null) {
    gContext = await createApplicationContextInner();
    // console.log("createApplicationContextImpl: ", JSON.stringify(gContext))
  }
  // console.log("createApplicationContextImpl: ", JSON.stringify(gContext))
  return gContext as Java.Wrapper<{}>;
}

// 在同一个 vm 里（在 Java.perform() 中调用这个函数）
export function getApplicationContext() {
  var ActivityThread = Java.use("android.app.ActivityThread");
  var app = ActivityThread.currentApplication();
  var context = app.getApplicationContext();
  return context;
}

export function getPackageName() {
  Java.perform(function () {
    var ActivityThread = Java.use("android.app.ActivityThread");
    var app = ActivityThread.currentApplication();
    var context = app.getApplicationContext();
    var pm = context.getPackageManager();
    var pi = pm.getPackageInfo(context.getPackageName(), 0);
    console.log(TAG, "Package Name: " + pi.packageName);
    return pi.packageName;
  });
  return null;
}

export function getDataPath(pkgName: string | undefined) {
  // var pkgName = getPackageName();
  if (pkgName) {
    Java.performNow(() => {
      var pattern = /\d+/;
      var name = Java.use("android.os.Environment").getExternalStorageDirectory().getName();
      if (name.match(pattern) != null) {
        var path = "/data/user/" + name + "/" + pkgName;
        return path;
      }
    });

    var path = "/data/data/" + pkgName;
    return path;
  }

  return null;
}

export function isPointerReadableWritable(ptr: NativePointer): boolean {
  const range = Process.findRangeByAddress(ptr);
  return range !== null && range.protection.indexOf("r") !== -1 && range.protection.indexOf("w") !== -1;
}

export function find_symbols_by_addr(addr: NativePointerValue) {
  var method_info = null;
  var func_mod = Process.findModuleByAddress(addr);
  if (func_mod) {
    var exports = func_mod.enumerateExports();
    var inports = func_mod.enumerateImports();
    for (var k = 0, length = exports.length; k < length; k++) {
      // console.log("[=]\tenum symbol: " + exports[k].name + ": " + exports[k].address + " = " + addr)
      if (Number(exports[k].address) == Number(addr)) {
        // console.log("[+]\tfind symbol: " + exports[k].name + ": " + exports[k].address + " = " + addr)
        method_info = exports[k];
        break;
      }
    }
    if (!method_info) {
      for (var k = 0, length = inports.length; k < length; k++) {
        // console.log("[=]\tenum symbol: " + inports[k].name + ": " + inports[k].address + " = " + addr)
        if (Number(inports[k].address) == Number(addr)) {
          // console.log("[+]\tfind symbol: " + inports[k].name + ": " + inports[k].address + " = " + addr)
          method_info = inports[k];
          break;
        }
      }
    }
  }
  return method_info;
}

export function createFolder(path: string, mode: number) {
  try {
    var mkdir = Module.findExportByName(null, "mkdir");
    if (!mkdir) {
      console.error(TAG, `[-]\tCannot find mkdir function`);
      return;
    }

    var mkdirFunc = new NativeFunction(mkdir, "int", ["pointer", "int"]);
    var pathPtr = Memory.allocUtf8String(path);
    var result = mkdirFunc(pathPtr, mode);
    if (result === 0) {
      console.log(TAG, `[+]\tFolder created at ${path}`);
    } else {
      console.error(TAG, `[-]\tFailed to create folder: ${path}, errno: ${result}`);
    }
  } catch (e) {
    console.error(TAG, `[-]\tException: ${e}`);
  }
}

export function generateRandomString(length: number) {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

export function dumpSo(so_name: string, path: string | null) {
  if (path == null) {
    path = getApkFilePath();
  }

  var libso = Process.getModuleByName(so_name);

  console.log(TAG, "[name]:", libso.name);
  console.log(TAG, "[base]:", libso.base);
  console.log(TAG, "[size]:", ptr(libso.size));
  console.log(TAG, "[path]:", libso.path);
  console.log(TAG, "[save path]:", path);

  // if (path == "")
  // {
  //     path = libso.path.substring(0, libso.path.lastIndexOf("/"));
  // }

  var file_path = path + "/" + libso.name + "_" + libso.base + "_" + ptr(libso.size) + ".so";
  console.log(TAG, "[+] save to: ", file_path);
  dumpMemory(libso.base, libso.size, file_path);
}

/**
 * dump java byte[]
 *     fname: dump 文件名，/data/data/<你的应用包名>/<fname>
 *     data: byte[]
 */
export function dumpJavaU8(fname: string | null, data: any) {
  try {
    const context = Java.use("android.app.ActivityThread").currentApplication().getApplicationContext();
    const filePath = context.getFilesDir().getPath() + "/" + fname;
    console.log(TAG, `Start write ${data.length} data to ${filePath}`);
    const fos = Java.use("java.io.FileOutputStream").$new(filePath);
    fos.write(data);
    fos.close();
    console.log(TAG, `write ${data.length} data success!`);
  } catch (e) {
    console.error(TAG, e);
  }
}

export function jsArrayBufferToJavaByteArray(buffer: ArrayBuffer): any {
  var jsBuffer = new Uint8Array(buffer);
  const javaBytes = Java.array("byte", Array.from(jsBuffer));

  return javaBytes; // 2 = NO_WRAP
}

/**
 * todo!
 * @param javaByteArray
 * @returns
 */
export function javaByteToJsArrayBufferV2(javaByteArray: any) {
  if (!javaByteArray) return null;

  const len = javaByteArray.length as number;
  if (len === 0) return new ArrayBuffer(0);

  try {
    const ByteBuffer = Java.use("java.nio.ByteBuffer");

    // 第1步：分配 DirectByteBuffer
    const directBuf = ByteBuffer.allocateDirect(len);

    // 第2步：把 byte[] 内容复制进去（这步是唯一一次 memcpy，速度极快）
    directBuf.put(javaByteArray);

    // 第3步：关键！用 Frida 的新 API 直接取 DirectBuffer 的地址
    // 从 Frida 15.1.17+ 开始官方加了这个超级好用的 wrapper
    const address = directBuf.$address as NativePointer | undefined;

    if (!address || address.isNull()) {
      throw new Error("Failed to get direct buffer address");
    }

    // 第4步：直接读内存 → 得到真正的 ArrayBuffer（零拷贝！）
    const arrayBuffer = address.readByteArray(len);

    if (!arrayBuffer) {
      throw new Error("readByteArray returned null");
    }

    console.log(`[√] java.byte[] → ArrayBuffer 成功，${len} bytes (zero-copy)`);
    return arrayBuffer;
  } catch (e) {
    console.error("[×] DirectBuffer 方案失败，回退到 MemoryAccess 方案", e);
    return javaByteToJsArrayBuffer(javaByteArray);
  }
}

export function javaByteToJsArrayBuffer(javaByteArray: any) {
  // 强制转换为 byte 数组类型，确保可以使用索引访问
  var Byte = Java.use("java.lang.Byte");

  // 假设 javaByteArray 是你的对象
  // 如果它是 Object 类型，需要先 cast: var arr = Java.cast(obj, Java.use("[B"));

  var jsArray = [];
  // 注意：Frida 的 Java 数组对象可以直接通过 .length 和下标访问
  for (var i = 0; i < javaByteArray.length; i++) {
    // Java byte 是有符号的 (-128 到 127)，为了转为无符号 byte，通常需要 & 0xFF
    // 但如果只是为了放入 ArrayBuffer，TypedArray 会自动处理
    jsArray.push(javaByteArray[i]);
  }

  // 生成 Uint8Array (ArrayBuffer 的视图)
  var uint8Arr = new Uint8Array(jsArray);
  var arrayBuffer = uint8Arr.buffer;
  return arrayBuffer;
}

export function dumpMemory(start: number | NativePointer, size: number, path: string) {
  var base: NativePointer;
  if (typeof start == "number") {
    base = ptr(start);
  } else {
    base = start;
  }

  var file_handle = new File(path, "wb");

  if (file_handle && file_handle != null) {
    Memory.protect(base, size, "rwx");

    var libso_buffer = base.readByteArray(size);
    if (libso_buffer != null) {
      file_handle.write(libso_buffer);
      file_handle.flush();
      file_handle.close();

      console.log(TAG, "[dump][+] base:", base, "\tsize:", size, "\tpath:", path);
    } else {
      console.log(TAG, "[dump][-] base:", base, "\tsize:", size, "\tpath:", path, " failed");
    }
  }
}

export function find_module_by_function_name(name: string) {
  var target_module = null;
  var addr = Module.findExportByName(null, name);

  if (addr == null) {
    return null;
  } else {
    target_module = Process.findModuleByAddress(addr);
  }

  return target_module;
}

export function readMaps() {
  var maps = [];
  var path = "/proc/" + Process.id + "/maps";
  console.log(TAG, "reading " + path);
  var file_handle = new File(path, "r");

  var line;
  while (((line = file_handle.readLine()), line.length != 0)) {
    maps.push(line);
    // console.log(TAG, line);
  }

  file_handle.close();

  return maps;
}

function readStdString(str: NativePointer) {
  const isTiny = (str.readU8() & 1) == 0;
  if (isTiny) {
    return str.add(1).readUtf8String();
  }
  return str
    .add(2 * Process.pointerSize)
    .readPointer()
    .readUtf8String();
}

export function scanMemorySync(pattern: string, startAddr: number | null, endAddr: number | null, maxMatches: number, context: CpuContext) {
  try {
    var ranges = Process.enumerateRanges("r--");
    var matches = [];
    var stopped = false;

    if (ranges.length === 0) {
      console.log(TAG, "[scan] [-]\tNo readable memory ranges found");
      return;
    }

    for (var i = 0; i < ranges.length && !stopped && matches.length < maxMatches; i++) {
      var range = ranges[i];
      if (startAddr && range.base.compare(startAddr) < 0) continue;
      if (endAddr && range.base.add(range.size).compare(endAddr) > 0) continue;

      try {
        var results = Memory.scanSync(range.base, range.size, pattern);
        for (var j = 0; j < results.length && matches.length < maxMatches; j++) {
          var match = results[j];
          console.log(TAG, `[scan] match: ${match.address.toString()}, size: ${match.size}`);
          matches.push(match.address);
        }
      } catch (e) {
        console.error(TAG, "[scan] [-]\tScan error in range " + range.base + ": " + e);
      }
    }

    if (matches.length === 0) {
      console.log(TAG, "[scan] [-]\tNo matches found");
    } else {
      console.log(TAG, "[scan] [+]\t" + matches.length + " matches found\n" + getStackTraceString(context, 4));
      matches.forEach(function (match) {
        console.log(TAG, "[scan] [+]\t" + hexdump(match, { length: 0x20 }));
      });
    }
  } catch (e) {
    console.error(TAG, "[scan] [-]\t" + "Exception: " + e);
  }
}

export function scanMemory(pattern: string, startAddr: number | null, endAddr: number | null, maxMatches: number) {
  try {
    var ranges = Process.enumerateRanges("rw-");
    var matches: NativePointer[] = [];
    var stopped = false;
    var pendingScans = 0;

    if (ranges.length === 0) {
      console.log(TAG, "[scan] [-]\tNo readable memory ranges found");
      return;
    }
    ranges.forEach(function (range) {
      if (stopped || matches.length >= maxMatches) {
        return;
      }

      if (startAddr && range.base.compare(startAddr) < 0) {
        return;
      }
      if (endAddr && range.base.add(range.size).compare(endAddr) > 0) {
        return;
      }

      pendingScans++;
      Memory.scan(range.base, range.size, pattern, {
        onMatch: function (address, size) {
          if (stopped || matches.length >= maxMatches) {
            stopped = true;
            return "stop";
          }
          console.log(TAG, `[scan] match: ${address.toString()}, size: ${size}`);
          matches.push(address);
          if (matches.length >= maxMatches) {
            stopped = true;
            return "stop";
          }
        },
        onError: function (reason) {
          console.error(TAG, "[scan] [-]\tScan error in range " + range.base + ": " + reason);
          if (--pendingScans === 0 && !stopped) {
            if (matches.length === 0) {
              console.log(TAG, "[scan] [-]\tNo matches found");
            } else {
              console.log(TAG, "[scan] [+]\t" + matches.length + " matches found");
              matches.forEach(function (match) {
                console.log(TAG, "[scan] [+]\t" + hexdump(match, { length: 20 }));
              });
            }
          }
        },
        onComplete: function () {
          if (--pendingScans === 0 && !stopped) {
            if (matches.length === 0) {
              console.log(TAG, "[scan] [-]\tNo matches found");
            } else {
              console.log(TAG, "[scan] [+]\t" + matches.length + " matches found");
              matches.forEach(function (match) {
                console.log(TAG, "[scan] [+]\t" + hexdump(match, { length: 20 }));
              });
            }
          }
        },
      });
    });

    if (pendingScans === 0) {
      console.log(TAG, "[scan] [+]\tNo valid memory ranges to scan");
      return;
    }
  } catch (e) {
    console.error("Exception: " + e);
  }
}

/**
 * default 是 anti 爱加密的检测
 * @param target_so map 的 第一个参数为 so 的名字，第二个参数为这个 so 中想清除的线程地址数组
 */

export function antiAnti(target_so: Map<String, NativePointer[] | null> | null) {
  var default_so = new Map([
    ["libexecmain.so", null],
    ["libexec.so", null],
    ["libijmdetect-drisk.so", null],
  ]);
  target_so == null ? (target_so = default_so) : (target_so = Object.assign(target_so, default_so));

  var pthread_create_addr = Module.findExportByName("libc.so", "pthread_create");
  if (pthread_create_addr) {
    // console.log("pthread_create_addr: ", pthread_create_addr);
    Interceptor.attach(pthread_create_addr, {
      onEnter: function (args) {
        // @ts-ignore
        for (var so of target_so) {
          var mod = Process.findModuleByAddress(args[2]);
          // console.log(TAG, "so name: " + so + " mod name: " + (mod == null ? null : mod.name));
          if (mod && mod.name == so[0]) {
            if (so[1] == null) {
              console.log(TAG, "so name: " + so + " mod name: " + (mod == null ? null : mod.name));
              Interceptor.replace(
                args[2],
                new NativeCallback(
                  function () {
                    console.log(TAG, "close thread: ");
                  },
                  "void",
                  ["void"],
                ),
              );
            } else {
              for (var addr of so[1]) {
                if (args[2].equals(addr.add(mod.base))) {
                  console.log(TAG, mod?.name, addr.add(mod.base), args[2], args[2].equals(addr.add(mod.base)));

                  // Interceptor.attach(args[2], () => {
                  //     // @ts-ignore
                  //     console.log(TAG, args[2], this.context.lr);
                  // })

                  Interceptor.replace(
                    args[2],
                    new NativeCallback(
                      function () {
                        console.log(TAG, "close thread: ");
                        // console.log("test");
                        // console.log(TAG, mod?.name + ": close thread: " + args[2])
                        // console.log(TAG, mod?.name + ": close thread: " + args[2]);
                      },
                      "void",
                      ["void"],
                    ),
                  );
                }
              }
            }
          }
        }
      },
      onLeave: function (retval) {},
    });
  }
}

/**
 * bool JavaVMExt::LoadNativeLibrary(JNIEnv* env,
                                     const std::string& path,
                                     jobject class_loader,
                                     jclass caller_class,
                                     std::string* error_msg)
 *
 */
export function hook_LoadNativeLibrary(fnOnEnter: Function | null, fnOnLeave: Function | null) {
  // art::JavaVMExt::LoadNativeLibrary(_JNIEnv *, std::string const&, _jobject *, _jclass *, std::string*)
  // _ZN3art9JavaVMExt17LoadNativeLibraryEP7_JNIEnvRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEP8_jobjectP7_jclassPS9_
  var LoadNativeLibrary_addr = Module.findExportByName("libart.so", "_ZN3art9JavaVMExt17LoadNativeLibraryEP7_JNIEnvRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEP8_jobjectP7_jclassPS9_");
  if (LoadNativeLibrary_addr != null) {
    Interceptor.attach(LoadNativeLibrary_addr, {
      onEnter(args) {
        this.path = readStdString(args[2]);
        console.log(TAG, this.path);
        if (fnOnEnter) fnOnEnter(this.path);
        //console.log(TAG);
        // console.log(TAG, args[2], "\n");
        // console.log(hexdump(args[2]), "\n")
        //console.log(hexdump(args[2].add(2*Process.pointerSize).readPointer()));
        // console.log(TAG, args[2], "\n", hexdump(args[2]), "\n",
        //             hexdump(args[2].readPointer(), "\n", ), "\n",
        //             hexdump(args[2].add(1 * Process.pointerSize).readPointer()), "\n",
        //             hexdump(args[2].add(2 * Process.pointerSize).readPointer()), "\n",);
        // console.log(TAG, hexdump(args[1]));
      },
      onLeave(retval) {
        if (fnOnLeave) fnOnLeave(this.path);
      },
    });
  }

  // art::JavaVMExt::LoadNativeLibrary(_JNIEnv *, std::string const&, _jobject *, _jclass *, std::string*)::$_16::operator()(_jobject *)const
  // _ZZN3art9JavaVMExt17LoadNativeLibraryEP7_JNIEnvRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEP8_jobjectP7_jclassPS9_ENK4$_16clESD_
  LoadNativeLibrary_addr = Module.findExportByName("libart.so", "_ZZN3art9JavaVMExt17LoadNativeLibraryEP7_JNIEnvRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEP8_jobjectP7_jclassPS9_ENK4$_16clESD_");
  if (LoadNativeLibrary_addr != null) {
    Interceptor.attach(LoadNativeLibrary_addr, {
      onEnter(args) {
        console.log(TAG, readStdString(args[2]));
        if (fnOnEnter) fnOnEnter();
      },
      onLeave(retval) {
        if (fnOnLeave) fnOnLeave();
      },
    });
  }
}

export function enumMaps(hashMapInstance: any) {
  var result: string = "\n\{\n";
  Java.perform(function () {
    hashMapInstance = Java.cast(hashMapInstance, Java.use("java.util.HashMap"));
    var HashMap = Java.use("java.util.HashMap"); // 替换为你的实际类路径

    var entrySet = hashMapInstance.entrySet();
    var entryIterator = entrySet.iterator();

    while (entryIterator.hasNext()) {
      var entry = Java.cast(entryIterator.next(), Java.use("java.util.Map$Entry"));
      var key = entry.getKey();
      var value = entry.getValue();

      // [B 类型输出
      let bytesCls = Java.use("[B");
      if (bytesCls.class.isInstance(value)) {
        value = byteToHexString(value);
      }

      result += "\t" + key + "\t=>\t" + value + "\n";
      // console.log('Key: ' + key + ', Value: ' + firstByte);
    }
    result += "\}";
  });
  return result;
}

export function enumLists(listInstance: any) {
  var result: string = "[";
  Java.perform(function () {
    var ArrayList = Java.use("java.util.ArrayList"); // 替换为你的实际类路径

    var iterator = listInstance.iterator();

    while (iterator.hasNext()) {
      var element = iterator.next();

      result += element.toString() + ", ";
    }
    result += "]";
  });
  return result;
}
// module.exports = {
//     hook_registerNative: hook_registerNative,
//     GetStackTraceString: getStackTraceString,
//     dump_so: dumpSo,
//     hook_call_constructors:hook_callConstructors
// }
