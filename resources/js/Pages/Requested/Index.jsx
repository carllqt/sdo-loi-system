import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import { AlertTriangle, ClipboardList, RefreshCw } from "lucide-react";
import { Button } from "@/Components/ui/button";
import PageHeader, { heroButton } from "@/Components/PageHeader";
import { useToast } from "@/Components/ToastContext";
import { formatDateTime } from "@/Pages/utils";
import AddRequestDialog from "./Partials/AddRequestDialog";
import RequestedTable from "./Partials/RequestedTable";

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

export default function Index({ requests, positions, schools, syncResult, lastSync }) {
    const [syncing, setSyncing] = useState(false);
    const [syncError, setSyncError] = useState("");
    const toast = useToast();

    const sync = () => {
        setSyncing(true);
        setSyncError("");
        router.post(route("requests.syncGoogleSheet"), {}, {
            preserveScroll: true,
            onSuccess: (page) => {
                const result = page.props.syncResult;
                if (!result) return;
                const summary = `${plural(result.imported, "new request")} added · ${result.skipped} already in the system`;
                if (result.invalid > 0) {
                    toast.warning("Sync finished with problems", {
                        description: `${summary} · ${plural(result.invalid, "response")} need correction (see details on the page).`,
                    });
                } else {
                    toast.success(result.imported ? "Google Forms synced" : "Already up to date", { description: summary });
                }
            },
            onError: (errors) => {
                const message = errors.sync ?? "Could not sync the Sheet. Please try again.";
                setSyncError(message);
                toast.error("Sync failed", { description: message });
            },
            onFinish: () => setSyncing(false),
        });
    };

    const hasDetails = syncResult && (syncResult.issues?.length > 0 || syncResult.missing_email > 0 || syncResult.gender_updated > 0);

    return (
        <AuthenticatedLayout
            breadcrumbs={{
                parent: "SDO LOI System",
                parentHref: route("requests.index"),
                current: "Requested",
            }}
        >
            <Head title="Requested" />
            <section className="space-y-5">
                <PageHeader
                    icon={ClipboardList}
                    accent="amber"
                    eyebrow="Step 1 of 3"
                    title="Requested"
                    description="New letters of intent waiting for review. Print the letter, then move the request to Processing."
                    total={requests.total}
                    totalLabel="Pending"
                    actions={(
                        <>
                            <Button type="button" className={heroButton.glass} disabled={syncing} onClick={sync}>
                                <RefreshCw className={syncing ? "animate-spin" : ""} aria-hidden="true" />
                                {syncing ? "Syncing…" : "Sync Google Forms"}
                            </Button>
                            <AddRequestDialog positions={positions} schools={schools} triggerClassName={`${heroButton.solid} text-orange-600`} />
                        </>
                    )}
                />

                {lastSync && (
                    <p className={`flex items-center gap-2 px-1 text-[0.75rem] ${lastSync.error ? "text-destructive" : "text-muted-foreground"}`}>
                        <span className={`size-2 rounded-full ${lastSync.error ? "bg-destructive" : "bg-emerald-500"}`} aria-hidden="true" />
                        {lastSync.error
                            ? `Last sync failed ${formatDateTime(lastSync.at)}: ${lastSync.error}`
                            : `Google Forms last synced ${formatDateTime(lastSync.at)}`}
                    </p>
                )}

                {syncError && (
                    <div role="alert" className="flex gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                        <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        <p>{syncError}</p>
                    </div>
                )}

                {hasDetails && !syncError && (
                    <div role="status" className="rounded-xl border border-amber-300/60 bg-amber-50 p-4 text-sm text-amber-900">
                        <p className="flex items-center gap-2 font-medium">
                            <AlertTriangle className="size-4" aria-hidden="true" /> Sync details
                        </p>
                        {syncResult.gender_updated > 0 && <p className="mt-1">Gender filled for {plural(syncResult.gender_updated, "existing request")}.</p>}
                        {syncResult.missing_email > 0 && <p className="mt-1">{plural(syncResult.missing_email, "new request")} have no email address, so no notification can be sent.</p>}
                        {syncResult.issues?.length > 0 && (
                            <>
                                <p className="mt-2">Fix these rows in the Google Sheet, then sync again:</p>
                                <ul className="mt-1 list-inside list-disc space-y-0.5">
                                    {syncResult.issues.map((issue) => <li key={issue}>{issue}</li>)}
                                </ul>
                            </>
                        )}
                    </div>
                )}

                <RequestedTable requests={requests} positions={positions} schools={schools} />
            </section>
        </AuthenticatedLayout>
    );
}
