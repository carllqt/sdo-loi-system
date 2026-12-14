import { Inbox } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import TablePagination from "@/Components/TablePagination";
import StatusBadge from "@/Components/StatusBadge";
import { formatDate, formatName, formatTime, maskEmail } from "@/Pages/utils";

const head = "h-10 px-4 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-slate-500";
// Keeps the actions visible while the rest of a wide table scrolls sideways.
const pinned = "sticky right-0 z-10 shadow-[-10px_0_14px_-12px_rgb(15_23_42/0.4)]";

const avatarColors = [
    "from-indigo-500 to-violet-500",
    "from-sky-500 to-blue-600",
    "from-emerald-500 to-teal-600",
    "from-amber-400 to-orange-500",
    "from-rose-500 to-pink-600",
    "from-fuchsia-500 to-purple-600",
    "from-cyan-500 to-sky-600",
];

function Avatar({ request }) {
    const name = `${request.first_name ?? ""} ${request.last_name ?? ""}`.trim();
    const initials = [request.first_name, request.last_name].map((part) => part?.[0] ?? "").join("").toUpperCase();
    const hash = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0);

    return (
        <span
            className={`flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-[0.72rem] font-bold text-white shadow-sm ${avatarColors[hash % avatarColors.length]}`}
            aria-hidden="true"
        >
            {initials || "?"}
        </span>
    );
}

/**
 * Request list shared by All, Requested, Processing and Completed.
 * `extraColumns`: [{ label, cell: (request) => node }], `actions`: (request) => node.
 */
export default function RequestsTable({
    requests,
    showStatus = false,
    extraColumns = [],
    actions,
    emptyTitle = "No requests here",
    emptyMessage = "Requests will appear here once they reach this stage.",
}) {
    const columnCount = 3 + (showStatus ? 1 : 0) + extraColumns.length + (actions ? 1 : 0);

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/60">
            <Table className="min-w-[780px] text-[0.82rem]">
                <TableHeader className="bg-slate-50/90">
                    <TableRow className="border-slate-200/80 hover:bg-transparent">
                        <TableHead className={head}>Employee</TableHead>
                        <TableHead className={head}>School</TableHead>
                        {showStatus && <TableHead className={head}>Status</TableHead>}
                        {extraColumns.map((column) => (
                            <TableHead key={column.label} className={head}>{column.label}</TableHead>
                        ))}
                        <TableHead className={head}>Requested</TableHead>
                        {actions && <TableHead className={`${head} ${pinned} bg-slate-50 text-right`}>Actions</TableHead>}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {requests.data.length ? (
                        requests.data.map((request) => (
                            <TableRow key={request.id} className="group border-slate-100 transition-colors hover:bg-indigo-50/40">
                                <TableCell className="px-4 py-2.5">
                                    <div className="flex items-center gap-3">
                                        <Avatar request={request} />
                                        <div className="min-w-0">
                                            <p className="truncate font-semibold text-slate-900">{formatName(request)}</p>
                                            <p className="truncate text-[0.72rem] text-slate-500">
                                                <span className="font-medium text-indigo-600">{request.position}</span>
                                                <span className="mx-1.5 text-slate-300">•</span>
                                                {maskEmail(request.email)}
                                            </p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="max-w-[15rem] truncate px-4 py-2.5 text-slate-600" title={request.school}>
                                    {request.school}
                                </TableCell>
                                {showStatus && (
                                    <TableCell className="px-4 py-2.5"><StatusBadge status={request.status} /></TableCell>
                                )}
                                {extraColumns.map((column) => (
                                    <TableCell key={column.label} className="px-4 py-2.5">{column.cell(request)}</TableCell>
                                ))}
                                <TableCell className="whitespace-nowrap px-4 py-2.5">
                                    <p className="font-medium text-slate-800">{formatDate(request.request_date)}</p>
                                    {request.submitted_at && (
                                        <p className="text-[0.72rem] text-slate-400">{formatTime(request.submitted_at)}</p>
                                    )}
                                </TableCell>
                                {actions && (
                                    <TableCell className={`${pinned} bg-white px-4 py-2.5 transition-colors group-hover:bg-[#f8f8ff]`}>
                                        <div className="flex items-center justify-end gap-1.5">{actions(request)}</div>
                                    </TableCell>
                                )}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow className="hover:bg-transparent">
                            <TableCell colSpan={columnCount} className="py-16">
                                <div className="flex flex-col items-center text-center">
                                    <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-500">
                                        <Inbox className="size-7" aria-hidden="true" />
                                    </div>
                                    <p className="mt-3 font-semibold text-slate-800">{emptyTitle}</p>
                                    <p className="mt-1 max-w-sm text-[0.82rem] text-slate-500">{emptyMessage}</p>
                                </div>
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>

            <TablePagination requests={requests} />
        </div>
    );
}
