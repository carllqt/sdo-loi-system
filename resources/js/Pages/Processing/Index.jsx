import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { Settings2 } from "lucide-react";
import PageHeader from "@/Components/PageHeader";
import ProcessingTable from "./Partials/ProcessingTable";

export default function Index({ requests }) {
    return (
        <AuthenticatedLayout
            breadcrumbs={{
                parent: "SDO LOI System",
                parentHref: route("requests.index"),
                current: "Processing",
            }}
        >
            <Head title="Processing" />
            <section className="space-y-5">
                <PageHeader
                    icon={Settings2}
                    accent="blue"
                    eyebrow="Step 2 of 3"
                    title="Processing"
                    description="Letters being processed. Print when needed, notify the employee by email, then mark the request as completed."
                    total={requests.total}
                    totalLabel="In processing"
                />
                <ProcessingTable requests={requests} />
            </section>
        </AuthenticatedLayout>
    );
}
