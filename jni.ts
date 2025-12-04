
export namespace EasyJni {
    const methodMap = new Map<string, NativePointer>();
    type ClassInfo = {
        className: string,
        jclass: NativePointer,
    }    
}
