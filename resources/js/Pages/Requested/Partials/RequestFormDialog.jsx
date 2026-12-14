import { useEffect, useRef } from "react";
import { useForm } from "@inertiajs/react";
import { DialogTitle } from "@headlessui/react";
import { PencilLine, UserPlus, X } from "lucide-react";
import Modal from "@/Components/Modal";
import { Button } from "@/Components/ui/button";
import { useToast } from "@/Components/ToastContext";
import { formatName } from "@/Pages/utils";

export function today() {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

const blank = { first_name: "", middle_name: "", last_name: "", gender: "", position: "", school: "", email: "", request_date: "" };

const fromRequest = (request) => ({
    first_name: request.first_name ?? "",
    middle_name: request.middle_name ?? "",
    last_name: request.last_name ?? "",
    gender: request.gender ?? "",
    position: request.position ?? "",
    school: request.school ?? "",
    email: request.email ?? "",
    request_date: request.request_date ?? "",
});

/** Keeps a saved value selectable even when it is not in the directory (e.g. older Google Form answers). */
const withCurrent = (options, value) =>
    value && !options.some((option) => option.name === value)
        ? [{ id: `current-${value}`, name: value, label: `${value} (not in list)` }, ...options]
        : options;

const inputClass = "mt-1.5 h-10 w-full rounded-xl border border-input bg-white px-3 text-[0.85rem] shadow-xs outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/15 aria-invalid:border-rose-400 aria-invalid:ring-rose-500/15 disabled:opacity-60";

/**
 * Add (no `request`) or edit (with `request`) a pending LOI request.
 */
export default function RequestFormDialog({ open, onClose, request: requestProp = null, positions = [], schools = [] }) {
    // Keep showing the edited request while the dialog animates closed.
    const lastRequest = useRef(null);
    if (requestProp) lastRequest.current = requestProp;
    const request = open ? requestProp : lastRequest.current;
    const editing = Boolean(request);
    const toast = useToast();
    const { data, setData, post, patch, processing, errors, reset, clearErrors } = useForm(blank);

    useEffect(() => {
        if (!open) return;
        clearErrors();
        setData(editing ? fromRequest(request) : { ...blank, request_date: today() });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, request?.id]);

    const close = () => {
        if (processing) return;
        onClose();
    };

    const submit = (event) => {
        event.preventDefault();
        const options = {
            preserveScroll: true,
            onSuccess: () => {
                onClose();
                reset();
                toast.success(editing ? "Request updated" : "Request added", {
                    description: editing
                        ? `Changes to ${formatName(data)} were saved.`
                        : `${formatName(data)} now appears in Requested.`,
                });
            },
            onError: (formErrors) => {
                if (formErrors.request) {
                    toast.error("Could not save the request", { description: formErrors.request });
                }
            },
        };
        if (editing) {
            patch(route("requests.update", request.id), options);
        } else {
            post(route("requests.store"), options);
        }
    };

    const fields = [
        { name: "first_name", label: "First name", required: true, autoComplete: "given-name" },
        { name: "middle_name", label: "Middle name / initial", autoComplete: "additional-name" },
        { name: "last_name", label: "Last name", required: true, autoComplete: "family-name" },
        { name: "gender", label: "Gender", options: [{ id: "Male", name: "Male" }, { id: "Female", name: "Female" }], required: true },
        { name: "request_date", label: "Request date", type: "date", required: true },
        { name: "position", label: "Position", options: withCurrent(positions, data.position), required: true },
        { name: "school", label: "School", options: withCurrent(schools, data.school), required: true, wide: true },
        { name: "email", label: "Email", type: "email", autoComplete: "email", wide: true, hint: "Needed to send the processed-document notification." },
    ];
    const Icon = editing ? PencilLine : UserPlus;

    return (
        <Modal show={open} onClose={close} closeable={!processing}>
            <div className="bg-card text-card-foreground">
                <div className="h-1.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" aria-hidden="true" />
                <div className="p-6">
                    <div className="mb-5 flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                            <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
                                <Icon className="size-5" aria-hidden="true" />
                            </div>
                            <div>
                                <DialogTitle className="text-[1.1rem] font-bold text-slate-900">
                                    {editing ? "Edit request" : "Add request"}
                                </DialogTitle>
                                <p className="mt-0.5 text-[0.82rem] text-slate-500">
                                    {editing
                                        ? "Correct the employee’s details. The request stays in Requested."
                                        : "Enter the employee’s details to create a pending LOI request."}
                                </p>
                            </div>
                        </div>
                        <Button type="button" variant="ghost" size="icon" className="rounded-lg" aria-label="Close dialog" onClick={close} disabled={processing}>
                            <X className="size-4" />
                        </Button>
                    </div>
                    <form onSubmit={submit} noValidate>
                        <fieldset disabled={processing} className="grid max-h-[65vh] gap-4 overflow-y-auto px-1 pb-1 sm:grid-cols-2">
                            {fields.map(({ name, label, options, wide, hint, ...attributes }) => {
                                const id = `request-form-${name}`;
                                const inputProps = {
                                    id, name, value: data[name],
                                    onChange: (event) => setData(name, event.target.value),
                                    "aria-invalid": Boolean(errors[name]),
                                    "aria-describedby": errors[name] ? `${id}-error` : undefined,
                                    className: inputClass,
                                    ...attributes,
                                };
                                return (
                                    <div key={name} className={wide ? "sm:col-span-2" : ""}>
                                        <label htmlFor={id} className="text-[0.8rem] font-semibold text-slate-700">
                                            {label}{attributes.required ? <span className="text-rose-500"> *</span> : <span className="font-normal text-slate-400"> (optional)</span>}
                                        </label>
                                        {options ? (
                                            <select {...inputProps}>
                                                <option value="">Select {label.toLowerCase()}</option>
                                                {options.map((option) => <option key={option.id} value={option.name}>{option.label ?? option.name}</option>)}
                                            </select>
                                        ) : <input {...inputProps} type={attributes.type ?? "text"} maxLength={255} />}
                                        {errors[name]
                                            ? <p id={`${id}-error`} className="mt-1 text-[0.75rem] font-medium text-rose-600">{errors[name]}</p>
                                            : hint && <p className="mt-1 text-[0.72rem] text-slate-400">{hint}</p>}
                                    </div>
                                );
                            })}
                        </fieldset>
                        <div className="mt-6 flex justify-end gap-2 border-t pt-4">
                            <Button type="button" size="lg" variant="outline" className="rounded-xl px-4" onClick={close} disabled={processing}>Cancel</Button>
                            <Button type="submit" size="lg" className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 font-semibold text-white shadow-md shadow-indigo-600/25 hover:opacity-95" disabled={processing}>
                                {processing ? "Saving…" : editing ? "Save changes" : "Save request"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </Modal>
    );
}
