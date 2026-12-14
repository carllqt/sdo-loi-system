import { useRef, useState } from "react";
import { router } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import ConfirmDialog from "@/Components/ConfirmDialog";
import StatusBadge from "@/Components/StatusBadge";
import { useToast } from "@/Components/ToastContext";
import { formatName } from "@/Pages/utils";

/** Row action button looks. */
const actionBase = "h-8 rounded-lg px-3 text-[0.78rem] font-semibold text-white shadow-sm transition hover:-translate-y-px hover:shadow-md disabled:translate-y-0 disabled:shadow-none";
export const actionButton = {
    process: `${actionBase} bg-gradient-to-r from-blue-600 to-indigo-600 shadow-indigo-600/25`,
    notify: `${actionBase} bg-gradient-to-r from-sky-500 to-cyan-500 shadow-sky-500/25`,
    resend: "h-8 rounded-lg border border-violet-200 bg-violet-50 px-3 text-[0.78rem] font-semibold text-violet-700 hover:bg-violet-100 hover:text-violet-800",
    complete: `${actionBase} bg-gradient-to-r from-emerald-500 to-teal-600 shadow-emerald-600/25 disabled:from-slate-300 disabled:to-slate-300 disabled:opacity-100`,
};

/** Who the action applies to, so the user can check before confirming. */
export function RequestSummary({ request, from, to, children }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4">
            <p className="font-semibold text-slate-900">{formatName(request)}</p>
            <p className="mt-0.5 text-[0.8rem] text-slate-500">
                {request.position} · {request.school}
            </p>
            {from && to && (
                <div className="mt-3 flex items-center gap-2" aria-label={`Status changes from ${from} to ${to}`}>
                    <StatusBadge status={from} />
                    <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
                    <StatusBadge status={to} />
                </div>
            )}
            {children}
        </div>
    );
}

/**
 * Holds which request an action is being confirmed for, runs the request on confirm,
 * and reports the result with a toast.
 */
export function useRequestAction({ method = "patch", url, success, failure, errorKey = "request" }) {
    const [target, setTarget] = useState(null);
    const [loading, setLoading] = useState(false);
    // Keeps the dialog content in place while its closing animation plays.
    const lastTarget = useRef(null);
    if (target) lastTarget.current = target;
    const toast = useToast();

    const confirm = () => {
        if (!target) return;
        const request = target;
        setLoading(true);
        router[method](url(request), {}, {
            preserveScroll: true,
            onSuccess: (page) => {
                // A redirect back with errors still counts as "success" for Inertia.
                const error = page.props.errors?.[errorKey];
                if (error) {
                    const { title, description } = failure(request, page.props.errors);
                    toast.error(title, { description });
                    return;
                }
                const { title, description } = success(request);
                toast.success(title, { description });
            },
            onError: (errors) => {
                const { title, description } = failure(request, errors);
                toast.error(title, { description });
            },
            onFinish: () => {
                setLoading(false);
                setTarget(null);
            },
        });
    };

    return {
        target,
        shown: target ?? lastTarget.current,
        loading,
        busy: loading,
        ask: (request) => setTarget(request),
        dialogProps: {
            open: target !== null,
            onOpenChange: (open) => !open && setTarget(null),
            loading,
            onConfirm: confirm,
        },
    };
}

export { ConfirmDialog };
