const themes = {
    amber: "from-amber-500 via-orange-500 to-rose-500 shadow-orange-500/25",
    blue: "from-sky-500 via-blue-600 to-indigo-600 shadow-blue-600/25",
    emerald: "from-emerald-500 via-teal-500 to-cyan-600 shadow-teal-600/25",
    indigo: "from-indigo-600 via-violet-600 to-fuchsia-600 shadow-violet-600/25",
};

/** Buttons placed on the gradient banner. */
export const heroButton = {
    glass: "h-9 rounded-xl border border-white/30 bg-white/15 px-3.5 text-[0.82rem] font-semibold text-white backdrop-blur hover:bg-white/25 hover:text-white",
    solid: "h-9 rounded-xl bg-white px-3.5 text-[0.82rem] font-semibold text-slate-900 shadow-lg shadow-black/10 hover:bg-white/90",
};

/** Colorful page banner shared by the request pages. */
export default function PageHeader({ icon: Icon, accent = "indigo", eyebrow, title, description, total, totalLabel = "Total", actions, children }) {
    return (
        <div className={`relative isolate overflow-hidden rounded-3xl bg-gradient-to-br p-6 text-white shadow-xl sm:p-7 ${themes[accent]}`}>
            {/* Decorative light shapes */}
            <div className="pointer-events-none absolute -top-24 -right-16 -z-10 size-72 rounded-full bg-white/15 blur-2xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 size-72 rounded-full bg-black/10 blur-3xl" aria-hidden="true" />
            <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.12]" aria-hidden="true">
                <defs>
                    <pattern id="hero-dots" width="18" height="18" patternUnits="userSpaceOnUse">
                        <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#hero-dots)" />
            </svg>

            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex min-w-0 items-start gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30 backdrop-blur">
                        <Icon className="size-6" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                        {eyebrow && (
                            <p className="inline-flex rounded-full bg-white/15 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] ring-1 ring-white/25">
                                {eyebrow}
                            </p>
                        )}
                        <h1 className="mt-1.5 text-[1.6rem] font-extrabold leading-tight tracking-tight">{title}</h1>
                        {description && <p className="mt-1 max-w-xl text-[0.85rem] text-white/80">{description}</p>}
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 lg:flex-nowrap lg:justify-end">
                    {actions}
                    {total !== undefined && (
                        <div className="rounded-2xl bg-white/15 px-4 py-2 text-right ring-1 ring-white/25 backdrop-blur">
                            <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/75">{totalLabel}</p>
                            <p className="text-[1.6rem] font-extrabold leading-tight tabular-nums">{total}</p>
                        </div>
                    )}
                </div>
            </div>
            {children}
        </div>
    );
}
