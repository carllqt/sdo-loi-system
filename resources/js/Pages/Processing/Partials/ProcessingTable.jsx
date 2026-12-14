import { Check, LoaderCircle, Mail } from "lucide-react";
import { Button } from "@/Components/ui/button";
import RequestsTable from "@/Components/RequestsTable";
import { NotificationBadge } from "@/Components/StatusBadge";
import { ConfirmDialog, RequestSummary, actionButton, useRequestAction } from "@/Components/RequestActionDialog";
import RequestPrintAction from "@/Pages/Requested/Partials/RequestPrintAction";
import { formatName } from "@/Pages/utils";

export default function ProcessingTable({ requests }) {
    const notify = useRequestAction({
        method: "post",
        url: (request) => route("requests.notifyProcessed", request.id),
        errorKey: "email",
        success: (request) => ({
            title: "Notification email sent",
            description: `The email service accepted the notice for ${formatName(request)}. Delivery may take a moment.`,
        }),
        failure: (request, errors) => ({
            title: errors.email_title ?? "Could not send the email",
            description: errors.email ?? "An unexpected error occurred. Refresh the page and try again.",
        }),
    });
    const complete = useRequestAction({
        url: (request) => route("requests.complete", request.id),
        success: (request) => ({
            title: "Marked as Completed",
            description: `${formatName(request)} is now in the Completed list.`,
        }),
        failure: (request, errors) => ({
            title: "Could not mark as Completed",
            description: errors.request ?? "Refresh the page and try again.",
        }),
    });
    const busy = notify.busy || complete.busy;
    const spinning = (action, request) => action.loading && action.target?.id === request.id;

    return (
        <>
            <RequestsTable
                requests={requests}
                emptyTitle="Nothing in processing"
                emptyMessage="Move a request here from Requested to start processing it."
                extraColumns={[{ label: "Notification", cell: (request) => <NotificationBadge sentAt={request.processed_email_sent_at} /> }]}
                actions={(request) => (
                    <>
                        <RequestPrintAction request={request} />
                        <Button
                            type="button"
                            className={`ml-1 ${request.processed_email_sent_at ? actionButton.resend : actionButton.notify}`}
                            title={request.processed_email_sent_at ? "Send the notification email again" : "Email the employee that the documents are processed"}
                            disabled={busy}
                            onClick={() => notify.ask(request)}
                        >
                            {spinning(notify, request) ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <Mail aria-hidden="true" />}
                            {request.processed_email_sent_at ? "Resend" : "Notify"}
                        </Button>
                        <Button
                            type="button"
                            className={actionButton.complete}
                            title={request.processed_email_sent_at ? "Mark as Completed" : "Send the notification email first"}
                            disabled={busy || !request.processed_email_sent_at}
                            onClick={() => complete.ask(request)}
                        >
                            {spinning(complete, request) ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <Check aria-hidden="true" />}
                            Complete
                        </Button>
                    </>
                )}
            />

            <ConfirmDialog
                {...notify.dialogProps}
                icon={Mail}
                tone="info"
                title={notify.shown?.processed_email_sent_at ? "Send the email again?" : "Send notification email?"}
                description="The employee is told that their LOI documents are processed. Check the address before sending."
                confirmLabel="Send email"
                loadingLabel="Sending…"
            >
                {notify.shown && (
                    <RequestSummary request={notify.shown}>
                        <p className="mt-3 flex items-center gap-2 break-all text-sm">
                            <Mail className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                            {notify.shown.email || <span className="text-destructive">No email address on file</span>}
                        </p>
                    </RequestSummary>
                )}
            </ConfirmDialog>

            <ConfirmDialog
                {...complete.dialogProps}
                icon={Check}
                tone="success"
                title="Mark as Completed?"
                description="Use this once the documents have been released. The request moves to the Completed list."
                confirmLabel="Mark as Completed"
                loadingLabel="Completing…"
            >
                {complete.shown && <RequestSummary request={complete.shown} from="Processing" to="Completed" />}
            </ConfirmDialog>
        </>
    );
}
