import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { CheckCircle2 } from "lucide-react";
import PageHeader from "@/Components/PageHeader";
import CompletedTable from "./Partials/CompletedTable";

export default function Index({ requests }) {
    return (
        <AuthenticatedLayout
            breadcrumbs={{
                parent: "SDO LOI System",
                parentHref: route("requests.index"),
                current: "Completed",
            }}
        >
            <Head title="Completed" />
            <section className="space-y-5">
                <PageHeader
                    icon={CheckCircle2}
                    accent="emerald"
                    eyebrow="Step 3 of 3"
                    title="Completed"
                    description="Finished requests. The letter can still be printed or viewed for records."
                    total={requests.total}
                    totalLabel="Completed"
                />
                <CompletedTable requests={requests} />
            </section>
        </AuthenticatedLayout>
    );
}
