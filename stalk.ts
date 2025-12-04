let TAG = "[hookenv]\t";

const arm64CM = new CModule(`
#include <gum/gumstalker.h>
#include <stdio.h>
#include <string.h>
#include <stdlib.h>

extern void on_message(const gchar *message);
static void log(const gchar *format, ...);
static void on_arm64_before(GumCpuContext *cpu_context, gpointer user_data);
static void on_arm64_after(GumCpuContext *cpu_context, gpointer user_data);

void hello() {
    on_message("Hello form CModule");
}

gpointer shared_mem[] = {0, 0};

gpointer 
get_shared_mem() 
{
    return shared_mem;
}


static void
log(const gchar *format, ...)
{
    gchar *message;
    va_list args;
    va_start(args, format);
    message = g_strdup_vprintf(format, args);
    va_end(args);
    on_message(message);
    g_free(message);
}


void transform(GumStalkerIterator *iterator,
               GumStalkerOutput *output,
               gpointer user_data)
{
    cs_insn *insn;

    while (gum_stalker_iterator_next(iterator, &insn))
    {
        // gboolean in_target = (gpointer)insn->address >= base && (gpointer)insn->address < end;
        // if(in_target)
        // {
            log("%p\t%s\t%s", (gpointer)insn->address, insn->mnemonic, insn->op_str);
            // gum_stalker_iterator_put_callout(iterator, on_arm64_before, (gpointer) insn->address, NULL);
        // }
        gum_stalker_iterator_keep(iterator);
        // if(in_target) 
        // {
            // gum_stalker_iterator_put_callout(iterator, on_arm64_after, (gpointer) insn->address, NULL);
        // }
    }
}

int i = 0;
void process (const GumEvent * event,
    GumCpuContext * cpu_context,
    gpointer user_data)
{
    switch (event->type)
    {
    case GUM_CALL:
        break;
    case GUM_RET:
        break;
    case GUM_EXEC:
    {
        gpointer so_base = *(gpointer*)user_data;
        gpointer func_start = *(gpointer*)(user_data + sizeof(gpointer));
        gpointer func_end = *(gpointer*)(user_data + sizeof(gpointer) * 2);
        gboolean in_target = (gpointer)cpu_context->pc >= func_start && (gpointer)cpu_context->pc < func_end;
        if(in_target)
        {
            i++;
            log("%p", cpu_context->pc - (guint64)so_base);
        }
    }
        break;
    case GUM_BLOCK:
        break;
    case GUM_COMPILE:
        break;
    default:
        break;
    }
}



const gchar * cpu_format = "
    0x%x\t0x%x\t0x%x\t0x%x\t0x%x
    \t0x%x\t0x%x\t0x%x\t0x%x\t0x%x
    \t0x%x\t0x%x\t0x%x\t0x%x\t0x%x
    \t0x%x\t0x%x\t0x%x\t0x%x\t0x%x
    \t0x%x\t0x%x\t0x%x\t0x%x\t0x%x
    \t0x%x\t0x%x\t0x%x\t0x%x\t0x%x
    \t0x%x\t0x%x\t0x%x
    ";

static void
on_arm64_before(GumCpuContext *cpu_context,
        gpointer user_data)
{

}

static void
on_arm64_after(GumCpuContext *cpu_context,
        gpointer user_data)
{

}

`, {
    on_message: new NativeCallback(messagePtr => {
        const message = messagePtr.readUtf8String();
        console.log(TAG, "=>\t", message);
        // send(message)
      }, 'void', ['pointer']),
});


const userData = Memory.alloc(Process.pageSize);


export function stalkerGetRange(tid:number, start:NativePointer) 
{
    let moduleMap = new ModuleMap();    
    let targetModule = moduleMap.find(start);
    if (targetModule)
    {
        const pointerSize = Process.pointerSize;
        userData.writePointer(targetModule.base)
        userData.add(pointerSize).writePointer(start);    
        userData.add(pointerSize * 2).writePointer(targetModule.base.add(targetModule.size));
 
    }
    
    console.log(TAG, "=> into GetRange");
    /**
        Needed Library 'liblog.so'
        Needed Library 'libz.so'
        Needed Library 'libandroid.so'
        Needed Library 'libstdc++.so'
        Needed Library 'libm.so'
        Needed Library 'libc.so'
        Needed Library 'libdl.so'
     * 
     */
    Stalker.exclude(Process.getModuleByName('libz.so'));
    Stalker.exclude(Process.getModuleByName('libc.so'));
    Stalker.exclude(Process.getModuleByName('libm.so'));
    Stalker.exclude(Process.getModuleByName('libstdc++.so'));
    Stalker.exclude(Process.getModuleByName('libdl.so'));
    Stalker.exclude(Process.getModuleByName('liblog.so'));
    Stalker.exclude(Process.getModuleByName('libandroid.so'));

    console.log(TAG, "=> exclude over");

    console.log(TAG, "=> start follow");
    Stalker.follow(tid, 
    {
        events:
        {
            exec: true
            // block: true
        },

        onEvent: arm64CM.process,
        data:userData
    })
}

export function stalkerStopTrace(tid:number)
{
    Stalker.unfollow(tid);
    Stalker.garbageCollect()
}