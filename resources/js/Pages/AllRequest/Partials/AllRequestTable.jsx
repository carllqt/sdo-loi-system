import RequestsTable from "@/Components/RequestsTable";

export default function AllRequestTable({ requests }) {
    return (
        <RequestsTable
            requests={requests}
            showStatus
            emptyTitle="No LOI requests yet"
            emptyMessage="Sync Google Forms or add a request from the Requested page to get started."
        />
    );
}
