export function formatTime(dateStr?: string): string {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000);
    if (diffDays === 0) return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return d.toLocaleDateString([], { weekday: "long" });
    return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

export function truncate(text: string, max = 60): string {
    return text.length > max ? text.slice(0, max) + "…" : text;
}

export type ActivityFeedItem = {
    id: number; channel_id: number; channel_name: string; is_dm: boolean;
    sender_id: number; sender_name: string; sender_avatar: string | null;
    content: string; created_at: string; emoticon_count: number;
};

export type WorkspaceFile = {
    id: number; message_id: number; channel_id: number; channel_name: string;
    is_dm: boolean; url: string; name: string; mime_type: string;
    creator_name: string; creator_avatar: string | null; created_at: string;
};
