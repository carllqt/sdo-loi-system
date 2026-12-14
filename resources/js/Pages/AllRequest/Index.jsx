import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, usePage } from "@inertiajs/react";
import { ArrowUpRight, CheckCircle2, ClipboardList, FolderOpen, Layers3, Settings2 } from "lucide-react";
import PageHeader from "@/Components/PageHeader";
import AllRequestTable from "./Partials/AllRequestTable";

const statCards = [
    { key: "all", label: "Total requests", hint: "All letters of intent", icon: FolderOpen, href: null,
      tile: "from-indigo-500 to-violet-600 shadow-indigo-500/30", tint: "from-indigo-50", bar: "bg-indigo-500" },
    { key: "requested", label: "Requested", hint: "Waiting for review", icon: ClipboardList, href: "requests.requested",
      tile: "from-amber-400 to-orange-500 shadow-orange-500/30", tint: "from-amber-50", bar: "bg-amber-500" },
    { key: "processing", label: "Processing", hint: "Being prepared", icon: Settings2, href: "requests.processing",
      tile: "from-sky-500 to-blue-600 shadow-blue-500/30", tint: "from-sky-50", bar: "bg-sky-500" },
    { key: "completed", label: "Completed", hint: "Released to employee", icon: CheckCircle2, href: "requests.completed",
      tile: "from-emerald-500 to-teal-600 shadow-emerald-500/30", tint: "from-emerald-50", bar: "bg-emerald-500" },
];

export default function Index({ requests }) {
    const { requestCounts = {} } = usePage().props;
    const total = requestCounts.all || 0;

    return (
        <AuthenticatedLayout
            breadcrumbs={{
                parent: "SDO LOI System",
                parentHref: route("requests.index"),
                current: "All LOI Requests",
            }}
        >
            <Head title="All LOI Requests" />
            <section className="space-y-5">
                <PageHeader
                    icon={Layers3}
                    accent="indigo"
                    eyebrow="Overview"
                    title="All LOI Requests"
                    description="Every teacher letter of intent across schools, from request to release."
                />

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map(({ key, label, hint, icon: Icon, href, tile, tint, bar }) => {
                        const value = requestCounts[key] ?? 0;
                        const share = key === "all" || !total ? 100 : Math.round((value / total) * 100);
                        const body = (
                            <>
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-slate-500">{label}</p>
                                        <p className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 tabular-nums">{value}</p>
                                    </div>
                                    <div className={`flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${tile}`}>
                                        <Icon className="size-5" aria-hidden="true" />
                                    </div>
                                </div>
                                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-200/70">
                                    <div className={`h-full rounded-full ${bar}`} style={{ width: `${share}%` }} />
                                </div>
                                <p className="mt-2 flex items-center justify-between text-[0.75rem] text-slate-500">
                                    <span>{hint}</span>
                                    {key !== "all" && <span className="font-semibold text-slate-700">{share}%</span>}
                                </p>
                                {href && (
                                    <ArrowUpRight className="absolute right-3 bottom-3 size-4 text-slate-300 opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                                )}
                            </>
                        );
                        const className = `group relative block rounded-2xl border border-white bg-gradient-to-br ${tint} to-white p-5 shadow-sm ring-1 ring-slate-200/70 transition hover:-translate-y-0.5 hover:shadow-lg`;
                        return href ? (
                            <Link key={key} href={route(href)} className={className}>{body}</Link>
                        ) : (
                            <div key={key} className={className}>{body}</div>
                        );
                    })}
                </div>

                <AllRequestTable requests={requests} />
            </section>
        </AuthenticatedLayout>
    );
}
