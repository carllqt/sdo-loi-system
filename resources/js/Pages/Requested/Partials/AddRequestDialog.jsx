import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/Components/ui/button";
import RequestFormDialog from "./RequestFormDialog";

export default function AddRequestDialog({ positions = [], schools = [], triggerClassName = "" }) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button type="button" size="lg" className={triggerClassName} onClick={() => setOpen(true)}>
                <Plus className="size-4" /> Add Request
            </Button>
            <RequestFormDialog open={open} onClose={() => setOpen(false)} positions={positions} schools={schools} />
        </>
    );
}
