import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";

const DURATION = 4000;
const MAX_VISIBLE = 4;

let listeners = [];
let nextId = 1;

function show(type, title, { description } = {}) {
    const item = { id: nextId++, type, title, description };
    listeners.forEach((listener) => listener(item));
    return item.id;
}

/** `toast.success("Saved", { description: "…" })` — same calls as before. */
export const toast = {
    success: (title, options) => show("success", title, options),
    error: (title, options) => show("error", title, options),
    warning: (title, options) => show("warning", title, options),
    info: (title, options) => show("info", title, options),
};

const styles = {
    success: { icon: CheckCircle2, color: "text-emerald-600", bar: "bg-emerald-500" },
    error: { icon: XCircle, color: "text-rose-600", bar: "bg-rose-500" },
    warning: { icon: AlertTriangle, color: "text-amber-600", bar: "bg-amber-500" },
    info: { icon: Info, color: "text-indigo-600", bar: "bg-indigo-500" },
};

function ToastItem({ item, onClose }) {
    const { icon: Icon, color, bar } = styles[item.type];

    // One timer per toast; other toasts appearing do not restart it.
    useEffect(() => {
        const timer = setTimeout(onClose, DURATION);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [item.id]);

    return (
        <div
            role={item.type === "error" ? "alert" : "status"}
            className="pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-xl border border-slate-200 bg-white py-3 pr-3 pl-4 shadow-lg shadow-slate-900/10 animate-in fade-in-0 slide-in-from-top-2"
        >
            <span className={`absolute inset-y-0 left-0 w-1 ${bar}`} aria-hidden="true" />
            <Icon className={`mt-0.5 size-[1.1rem] shrink-0 ${color}`} aria-hidden="true" />
            <div className="min-w-0 flex-1">
                <p className="text-[0.85rem] font-semibold text-slate-900">{item.title}</p>
                {item.description && <p className="mt-0.5 text-[0.78rem] leading-snug text-slate-500">{item.description}</p>}
            </div>
            <button
                type="button"
                onClick={onClose}
                className="-mt-0.5 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Dismiss notification"
            >
                <X className="size-3.5" />
            </button>
        </div>
    );
}

/** Renders toasts in the top-right corner. Mount once, at the app root. */
export function Toaster() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const add = (item) => setItems((current) => [...current, item].slice(-MAX_VISIBLE));
        listeners.push(add);
        return () => {
            listeners = listeners.filter((listener) => listener !== add);
        };
    }, []);

    const remove = (id) => setItems((current) => current.filter((item) => item.id !== id));

    return (
        <div
            aria-live="polite"
            className="pointer-events-none fixed top-4 right-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2"
        >
            {items.map((item) => (
                <ToastItem key={item.id} item={item} onClose={() => remove(item.id)} />
            ))}
        </div>
    );
}
