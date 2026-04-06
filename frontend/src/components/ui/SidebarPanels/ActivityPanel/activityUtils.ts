export type ActivityFeedItem = {
    id: number; channel_id: number; channel_name: string; is_dm: boolean;
    sender_id: number; sender_name: string; sender_avatar: string | null;
    content: string; created_at: string; emoticon_count: number;
};

export function formatTime(dateStr?: string): string {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 60) return `${diffMins} mins`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return d.toLocaleDateString([], { weekday: "long" });
    return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

export function groupByDate(items: ActivityFeedItem[]): { label: string; items: ActivityFeedItem[] }[] {
    const groups: Record<string, ActivityFeedItem[]> = {};
    const now = new Date();
    for (const item of items) {
        const d = new Date(item.created_at);
        const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000);
        const label = diffDays === 0 ? "Today" : diffDays === 1 ? "Yesterday" : d.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" });
        if (!groups[label]) groups[label] = [];
        groups[label].push(item);
    }
    return Object.entries(groups).map(([label, items]) => ({ label, items }));
}

export function truncate(text: string, max = 80): string {
    return text.length > max ? text.slice(0, max) + "…" : text;
}
