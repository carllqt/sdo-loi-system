import { AlertDialog } from "radix-ui";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/Components/ui/button";

const tones = {
    default: { icon: "from-indigo-500 to-violet-600 shadow-indigo-500/30", strip: "from-indigo-500 via-violet-500 to-fuchsia-500", button: "from-indigo-600 to-violet-600 shadow-indigo-600/25" },
    info: { icon: "from-sky-500 to-indigo-600 shadow-blue-500/30", strip: "from-sky-500 via-blue-600 to-indigo-600", button: "from-blue-600 to-indigo-600 shadow-indigo-600/25" },
    success: { icon: "from-emerald-500 to-teal-600 shadow-emerald-500/30", strip: "from-emerald-500 via-teal-500 to-cyan-500", button: "from-emerald-500 to-teal-600 shadow-emerald-600/25" },
    warning: { icon: "from-amber-400 to-orange-500 shadow-orange-500/30", strip: "from-amber-400 via-orange-500 to-rose-500", button: "from-amber-500 to-orange-600 shadow-orange-600/25" },
};

/**
 * Confirmation step before an action that changes data.
 * Stays open (and cannot be dismissed) while `loading`, so the result is always seen.
 */
export default function ConfirmDialog({
    open,
    onOpenChange,
    title,
    description,
    children,
    icon: Icon,
    tone = "default",
    confirmLabel = "Confirm",
    loadingLabel = "Saving…",
    cancelLabel = "Cancel",
    loading = false,
    onConfirm,
}) {
    const style = tones[tone] ?? tones.default;
    const guard = (event) => loading && event.preventDefault();

    return (
        <AlertDialog.Root open={open} onOpenChange={(next) => !loading && onOpenChange(next)}>
            <AlertDialog.Portal>
                <AlertDialog.Overlay className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
                <AlertDialog.Content
                    onEscapeKeyDown={guard}
                    className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl bg-card p-6 pt-7 text-card-foreground shadow-2xl ring-1 ring-black/5 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
                >
                    <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${style.strip}`} aria-hidden="true" />
                    <div className="flex items-start gap-4">
                        {Icon && (
                            <div className={`flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${style.icon}`}>
                                <Icon className="size-5" aria-hidden="true" />
                            </div>
                        )}
                        <div className="min-w-0 flex-1">
                            <AlertDialog.Title className="text-[1.1rem] font-bold leading-tight text-slate-900">{title}</AlertDialog.Title>
                            <AlertDialog.Description className="mt-1.5 text-[0.82rem] leading-relaxed text-slate-500">
                                {description}
                            </AlertDialog.Description>
                        </div>
                    </div>

                    {children && <div className="mt-5">{children}</div>}

                    <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                        {/* Plain button: the shared Button cannot take Radix's ref via asChild. */}
                        <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            className="rounded-xl px-4"
                            disabled={loading}
                            onClick={() => onOpenChange(false)}
                        >
                            {cancelLabel}
                        </Button>
                        <Button
                            type="button"
                            size="lg"
                            className={`rounded-xl bg-gradient-to-r px-4 font-semibold text-white shadow-md hover:opacity-95 ${style.button}`}
                            disabled={loading}
                            aria-busy={loading}
                            onClick={onConfirm}
                        >
                            {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
                            {loading ? loadingLabel : confirmLabel}
                        </Button>
                    </div>
                </AlertDialog.Content>
            </AlertDialog.Portal>
        </AlertDialog.Root>
    );
}
