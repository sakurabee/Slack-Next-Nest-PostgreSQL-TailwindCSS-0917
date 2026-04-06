"use client";

import { resolveMediaUrl } from "@/lib/utils";

type SentMessage = { id: number; channel_id: number; channel_name: string; is_dm: boolean; content: string; sender_id: number; sender_name: string; sender_avatar: string | null; created_at: string };

function formatDateGroup(dateStr: string): string {
    const d = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000);
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    return d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
}

function formatTime(dateStr: string): string {
    return new Date(dateStr).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function groupByDate(messages: SentMessage[]) {
    const groups: Map<string, SentMessage[]> = new Map();
    for (const m of messages) {
        const d = new Date(m.created_at);
        const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push(m);
    }
    return Array.from(groups.entries()).map(([, items]) => ({ label: formatDateGroup(items[0].created_at), items }));
}

type Props = { messages: SentMessage[]; loading: boolean; onOpen: (channelId: number) => void };

export function SentTab({ messages, loading, onOpen }: Props) {
    if (loading) return <div className="flex items-center justify-center py-16 text-gray-400 text-sm">Loading…</div>;
    if (messages.length === 0) return (
        <div className="flex flex-col items-center justify-center py-16 gap-3 text-gray-400">
            <span className="text-5xl">📤</span>
            <p className="text-sm">No sent messages yet.</p>
        </div>
    );

    const groups = groupByDate(messages);
    return (
        <div className="space-y-4">
            {groups.map((group) => (
                <div key={group.label}>
                    <p className="text-[13px] font-semibold text-gray-500 mb-2">{group.label}</p>
                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                        {group.items.map((msg) => {
                            const avatarSrc = resolveMediaUrl(msg.sender_avatar) ?? "/sidebar/init-avatar.png";
                            return (
                                <div key={msg.id} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors" onClick={() => onOpen(msg.channel_id)}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={avatarSrc} alt={msg.sender_name} className="w-9 h-9 rounded-md object-cover shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[14px] font-semibold text-[#1d1c1d] truncate">{msg.is_dm ? msg.sender_name : `#${msg.channel_name}`}</p>
                                        <p className="text-[13px] text-gray-500 truncate">{msg.content}</p>
                                    </div>
                                    <span className="text-[12px] text-gray-400 shrink-0">{formatTime(msg.created_at)}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}
