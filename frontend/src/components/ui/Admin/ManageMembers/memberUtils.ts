export const RF = { ALL: 1, CHANNEL_CHAT: 2, DM: 4, CHANNEL_CREATE: 8 } as const;
type RFKey = keyof typeof RF;

export function hasFlag(flags: number, flag: number) { return (flags & flag) !== 0; }
export function isBlocked(flags: number, flag: number) { return hasFlag(flags, RF.ALL) || hasFlag(flags, flag); }

export const RESTRICTION_DEFS: { key: RFKey; label: string; desc: string }[] = [
    { key: "ALL", label: "Block all activity", desc: "Cannot chat, DM, or create channels" },
    { key: "CHANNEL_CHAT", label: "Block channel messages", desc: "Cannot send messages in channels" },
    { key: "DM", label: "Block direct messages", desc: "Cannot send or start DMs" },
    { key: "CHANNEL_CREATE", label: "Block channel creation", desc: "Cannot create new channels" },
];

export const DURATION_OPTIONS = [
    { label: "Indefinitely", ms: null as number | null },
    { label: "5 minutes", ms: 5 * 60 * 1000 },
    { label: "30 minutes", ms: 30 * 60 * 1000 },
    { label: "1 hour", ms: 60 * 60 * 1000 },
    { label: "6 hours", ms: 6 * 60 * 60 * 1000 },
    { label: "1 day", ms: 24 * 60 * 60 * 1000 },
    { label: "3 days", ms: 3 * 24 * 60 * 60 * 1000 },
    { label: "7 days", ms: 7 * 24 * 60 * 60 * 1000 },
];

export type Member = {
    id: number; name: string; display_name?: string | null; email: string;
    avatar?: string | null; status?: string | null;
    restriction_flags: number; suspended_until?: string | null;
};

export function formatExpiry(until: string | null | undefined): string | null {
    if (!until) return null;
    const diff = new Date(until).getTime() - Date.now();
    if (diff <= 0) return null;
    const m = Math.round(diff / 60000);
    if (m < 60) return `${m}m`;
    const h = Math.round(diff / 3600000);
    if (h < 24) return `${h}h`;
    return `${Math.round(diff / 86400000)}d`;
}

export function restrictionBadges(flags: number): { label: string; color: string }[] {
    if (flags === 0) return [];
    if (hasFlag(flags, RF.ALL)) return [{ label: "All blocked", color: "bg-red-100 text-red-700" }];
    const badges = [];
    if (hasFlag(flags, RF.CHANNEL_CHAT)) badges.push({ label: "No channel chat", color: "bg-orange-100 text-orange-700" });
    if (hasFlag(flags, RF.DM)) badges.push({ label: "No DMs", color: "bg-orange-100 text-orange-700" });
    if (hasFlag(flags, RF.CHANNEL_CREATE)) badges.push({ label: "No channel creation", color: "bg-yellow-100 text-yellow-700" });
    return badges;
}
