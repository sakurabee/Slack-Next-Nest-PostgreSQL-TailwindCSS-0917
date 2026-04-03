"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useMessage } from "@/hooks/useMessage";
import { useChannel } from "@/hooks/useChannel";
import { api } from "@/services/api";
import { resolveMediaUrl } from "@/lib/utils";
import MessageInput from "@/components/ui/Message/MessageInput";
import { ChannelMessage } from "@/types/message";
import { useRouter } from "next/navigation";
import { chatPath } from "@/lib/channelSlug";

type ThreadItem = {
    id: number;
    channel_id: number;
    channel_name: string;
    is_dm: boolean;
    content: string;
    sender_id: number;
    sender_name: string;
    sender_avatar: string | null;
    created_at: string;
    reply_count: number;
    latest_reply: {
        id: number;
        content: string;
        sender_name: string;
        sender_avatar: string | null;
        created_at: string;
    } | null;
};

function formatTime(dateStr?: string): string {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000);
    const timeStr = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (diffDays === 0) return `Today at ${timeStr}`;
    if (diffDays === 1) return `Yesterday at ${timeStr}`;
    if (diffDays < 7) return `${d.toLocaleDateString([], { weekday: "long" })} at ${timeStr}`;
    return `${d.toLocaleDateString([], { month: "short", day: "numeric" })} at ${timeStr}`;
}

export default function ThreadsPage() {
    const [items, setItems] = useState<ThreadItem[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const { openThread, threadMessagesByParent, requestThreadMessages, messagesByChannel } = useMessage();
    const { channels, setCurrentChannel } = useChannel();
    const router = useRouter();

    const fetchThreads = useCallback(() => {
        setLoading(true);
        const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
        const url = wsId ? `/messages/threads?workspace_id=${wsId}` : '/messages/threads';
        api.get<{ ok: boolean; items: ThreadItem[] }>(url)
            .then((res) => { if (res?.ok) setItems(res.items ?? []); })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => { fetchThreads(); }, [fetchThreads]);

    // Build a fake ChannelMessage from a ThreadItem so we can pass it to openThread
    const buildParentMessage = (item: ThreadItem): ChannelMessage => ({
        id: item.id,
        content: item.content,
        sender_id: item.sender_id,
        channel_id: item.channel_id,
        parent_id: null,
        created_at: item.created_at,
        sender: {
            id: item.sender_id,
            name: item.sender_name,
            display_name: item.sender_name,
            avatar: item.sender_avatar ?? undefined,
        },
    });

    const handleReply = (item: ThreadItem) => {
        const ch = channels.find((c) => c.id === item.channel_id);
        if (ch) setCurrentChannel(ch.id);
        openThread(buildParentMessage(item));
        router.push(chatPath(item.channel_id, item.is_dm));
    };

    const selfId = user?.id != null ? Number(user.id) : null;

    return (
        <div className="h-full overflow-y-auto bg-white">
            <div className="px-6 py-4 border-b border-gray-200">
                <h1 className="text-[22px] font-bold text-[#1d1c1d]">Threads</h1>
            </div>

            {loading ? (
                <div className="flex items-center justify-center h-48 text-gray-400">Loading…</div>
            ) : items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-gray-400 gap-2">
                    <span className="text-4xl">💬</span>
                    <p className="text-sm">No threads yet. Start a reply in any channel.</p>
                </div>
            ) : (
                <div className="divide-y divide-gray-100">
                    {items.map((item) => {
                        const avatarSrc = resolveMediaUrl(item.sender_avatar) ?? "/sidebar/init-avatar.png";
                        const latestAvatarSrc = item.latest_reply
                            ? (resolveMediaUrl(item.latest_reply.sender_avatar) ?? "/sidebar/init-avatar.png")
                            : null;
                        const isOwn = item.sender_id === selfId;

                        return (
                            <div key={item.id} className="px-6 py-5">
                                {/* Channel / DM label */}
                                <div className="mb-2">
                                    <span className="text-[13px] font-semibold text-[#1d1c1d]">
                                        {item.is_dm ? "Direct message" : `# ${item.channel_name}`}
                                    </span>
                                </div>

                                {/* Thread card */}
                                <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
                                    {/* Parent message */}
                                    <div className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={avatarSrc} alt={item.sender_name} className="w-9 h-9 rounded-md object-cover shrink-0 mt-0.5" />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-baseline gap-2 mb-0.5">
                                                <span className="font-semibold text-[15px] text-[#1d1c1d]">
                                                    {isOwn ? "You" : item.sender_name}
                                                </span>
                                                <span className="text-xs text-gray-400">{formatTime(item.created_at)}</span>
                                            </div>
                                            <p className="text-[15px] text-[#1d1c1d] whitespace-pre-wrap break-words">{item.content}</p>
                                        </div>
                                    </div>

                                    {/* Latest reply preview */}
                                    {item.latest_reply && (
                                        <div className="flex items-start gap-3 px-4 py-3 bg-gray-50 border-t border-gray-100 hover:bg-gray-100 cursor-pointer" onClick={() => handleReply(item)}>
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={latestAvatarSrc!} alt={item.latest_reply.sender_name} className="w-8 h-8 rounded-md object-cover shrink-0 mt-0.5" />
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-baseline gap-2 mb-0.5">
                                                    <span className="font-semibold text-[14px] text-[#1d1c1d]">
                                                        {item.latest_reply.sender_name === item.sender_name && isOwn
                                                            ? "You"
                                                            : item.latest_reply.sender_name}
                                                    </span>
                                                    <span className="text-xs text-gray-400">{formatTime(item.latest_reply.created_at)}</span>
                                                </div>
                                                <p className="text-[14px] text-gray-600 truncate">{item.latest_reply.content}</p>
                                            </div>
                                        </div>
                                    )}

                                    {/* Reply count + reply input */}
                                    <div className="border-t border-gray-100 px-4 py-2 flex items-center gap-2">
                                        <button
                                            onClick={() => handleReply(item)}
                                            className="text-xs text-[#1264a3] hover:underline font-medium"
                                        >
                                            {item.reply_count} {item.reply_count === 1 ? "reply" : "replies"}
                                        </button>
                                    </div>

                                    {/* Inline reply input */}
                                    <div className="border-t border-gray-100 px-2 pb-2">
                                        <MessageInput
                                            placeholder="Reply…"
                                            parentId={item.id}
                                            channelId={item.channel_id}
                                        />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
