import { ChannelMessage } from "@/types/message";

function dateKey(iso?: string) {
    if (!iso) return new Date().toDateString();
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return new Date().toDateString();
    return d.toDateString();
}

function dateLabel(iso?: string) {
    const d = iso ? new Date(iso) : new Date();
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

export function groupMessagesByDate(messages: ChannelMessage[]) {
    const groups: { key: string; label: string; items: ChannelMessage[] }[] = [];
    for (const m of messages) {
        const key = dateKey(m.created_at);
        const label = dateLabel(m.created_at);
        const last = groups[groups.length - 1];
        if (!last || last.key !== key) groups.push({ key, label, items: [m] });
        else last.items.push(m);
    }
    return groups;
}
