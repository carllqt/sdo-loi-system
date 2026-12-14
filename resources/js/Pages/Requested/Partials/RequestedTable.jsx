import { useState } from "react";
import { ArrowRight, LoaderCircle, PencilLine } from "lucide-react";
import { Button } from "@/Components/ui/button";
import RequestsTable from "@/Components/RequestsTable";
import { ConfirmDialog, RequestSummary, actionButton, useRequestAction } from "@/Components/RequestActionDialog";
import { formatName } from "@/Pages/utils";
import RequestPrintAction from "./RequestPrintAction";
import RequestFormDialog from "./RequestFormDialog";

export default function RequestedTable({ requests, positions = [], schools = [] }) {
    const [editing, setEditing] = useState(null);
    const process = useRequestAction({
        url: (request) => route("requests.process", request.id),
        success: (request) => ({
            title: "Moved to Processing",
            description: `${formatName(request)} is now in the Processing queue.`,
        }),
        failure: (request, errors) => ({
            title: "Could not move to Processing",
            description: errors.request ?? "Refresh the page and try again.",
        }),
    });

    return (
        <>
            <RequestsTable
                requests={requests}
                emptyTitle="No pending requests"
                emptyMessage="New requests appear here after you sync Google Forms or add one manually."
                actions={(request) => (
                    <>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 hover:text-amber-700"
                            aria-label={`Edit request of ${formatName(request)}`}
                            title="Edit details"
                            disabled={process.busy}
                            onClick={() => setEditing(request)}
                        >
                            <PencilLine className="size-4" />
                        </Button>
                        <RequestPrintAction request={request} />
                        <Button
                            type="button"
                            className={`ml-1 ${actionButton.process}`}
                            disabled={process.busy}
                            onClick={() => process.ask(request)}
                        >
                            {process.loading && process.target?.id === request.id
                                ? <LoaderCircle className="animate-spin" aria-hidden="true" />
                                : <ArrowRight aria-hidden="true" />}
                            Process
                        </Button>
                    </>
                )}
            />

            <RequestFormDialog
                open={editing !== null}
                request={editing}
                onClose={() => setEditing(null)}
                positions={positions}
                schools={schools}
            />

            <ConfirmDialog
                {...process.dialogProps}
                icon={ArrowRight}
                tone="info"
                title="Move to Processing?"
                description="The request leaves the Requested queue and appears under Processing. You can still print the letter there."
                confirmLabel="Move to Processing"
                loadingLabel="Moving…"
            >
                {process.shown && <RequestSummary request={process.shown} from="Pending" to="Processing" />}
            </ConfirmDialog>
        </>
    );
}
