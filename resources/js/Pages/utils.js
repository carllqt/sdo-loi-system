export function formatName(request) {
    return [request.first_name, request.middle_name, request.last_name]
        .filter(Boolean)
        .join(" ");
}

export function maskEmail(email) {
    if (!email || !email.includes("@")) return "—";

    const [localPart, domain] = email.split("@");
    const visibleCharacter = localPart.charAt(0);

    return `${visibleCharacter}${"*".repeat(Math.max(localPart.length - 1, 3))}@${domain}`;
}

export function formatDate(date) {
    if (!date) return "—";

    // A plain YYYY-MM-DD is a calendar date: read it as local, not UTC midnight.
    const plain = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    const parsedDate = plain ? new Date(plain[1], plain[2] - 1, plain[3]) : new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "—";
    }

    return new Intl.DateTimeFormat("en-PH", {
        year: "numeric",
        month: "short",
        day: "numeric",
    }).format(parsedDate);
}

export function formatTime(dateTime) {
    if (!dateTime) return "";

    const parsedDate = new Date(dateTime);
    if (Number.isNaN(parsedDate.getTime())) return "";

    return new Intl.DateTimeFormat("en-PH", {
        timeZone: "Asia/Manila",
        hour: "numeric",
        minute: "2-digit",
    }).format(parsedDate);
}

export function formatDateTime(dateTime) {
    if (!dateTime) return "—";

    const parsedDate = new Date(dateTime);
    if (Number.isNaN(parsedDate.getTime())) return "—";

    return new Intl.DateTimeFormat("en-PH", {
        timeZone: "Asia/Manila",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
    }).format(parsedDate);
}
