import RequestsTable from "@/Components/RequestsTable";
import { NotificationBadge } from "@/Components/StatusBadge";
import RequestPrintAction from "@/Pages/Requested/Partials/RequestPrintAction";

export default function CompletedTable({ requests }) {
    return (
        <RequestsTable
            requests={requests}
            emptyTitle="No completed requests yet"
            emptyMessage="Requests marked as Completed in Processing appear here."
            extraColumns={[{ label: "Notification", cell: (request) => <NotificationBadge sentAt={request.processed_email_sent_at} /> }]}
            actions={(request) => <RequestPrintAction request={request} />}
        />
    );
}
