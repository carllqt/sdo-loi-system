import { MailCheck, MailX } from "lucide-react";
import { formatDateTime } from "@/Pages/utils";

const statuses = {
    Pending: { dot: "bg-amber-500", className: "bg-amber-50 text-amber-700 ring-amber-500/25" },
    Processing: { dot: "bg-sky-500 animate-pulse", className: "bg-sky-50 text-sky-700 ring-sky-500/25" },
    Completed: { dot: "bg-emerald-500", className: "bg-emerald-50 text-emerald-700 ring-emerald-500/25" },
};

export default function StatusBadge({ status }) {
    const { dot, className } = statuses[status] ?? statuses.Pending;

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.72rem] font-semibold ring-1 ring-inset ${className}`}>
            <span className={`size-1.5 rounded-full ${dot}`} aria-hidden="true" />
            {status}
        </span>
    );
}

/** Whether the employee was notified that their documents are processed. */
export function NotificationBadge({ sentAt }) {
    if (!sentAt) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-[0.72rem] font-medium text-slate-500 ring-1 ring-inset ring-slate-300/60">
                <MailX className="size-3.5" aria-hidden="true" />
                Not notified
            </span>
        );
    }

    return (
        <span
            className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-0.5 text-[0.72rem] font-semibold text-violet-700 ring-1 ring-inset ring-violet-500/25"
            title={`Email sent ${formatDateTime(sentAt)}`}
        >
            <MailCheck className="size-3.5" aria-hidden="true" />
            Notified
        </span>
    );
}
