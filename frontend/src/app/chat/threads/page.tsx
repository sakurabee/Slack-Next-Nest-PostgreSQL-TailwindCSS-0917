"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useMessage } from "@/hooks/useMessage";
import { useChannel } from "@/hooks/useChannel";
import { api } from "@/services/api";
import { ChannelMessage } from "@/types/message";
import { useRouter } from "next/navigation";
import { chatPath } from "@/lib/channelSlug";
import { ThreadCard } from "./components/ThreadCard";

type ThreadItem = {
    id: number; channel_id: number; channel_name: string; is_dm: boolean;
    content: string; sender_id: number; sender_name: string; sender_avatar: string | null;
    created_at: string; reply_count: number;
    latest_reply: { id: number; content: string; sender_name: string; sender_avatar: string | null; created_at: string } | null;
};

export default function ThreadsPage() {
    const [items, setItems] = useState<ThreadItem[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const { openThread } = useMessage();
    const { channels, setCurrentChannel } = useChannel();
    const router = useRouter();

    const fetchThreads = useCallback(() => {
        setLoading(true);
        const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
        api.get<{ ok: boolean; items: ThreadItem[] }>(wsId ? `/messages/threads?workspace_id=${wsId}` : "/messages/threads")
            .then((res) => { if (res?.ok) setItems(res.items ?? []); })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => { fetchThreads(); }, [fetchThreads]);

    const buildParentMessage = (item: ThreadItem): ChannelMessage => ({
        id: item.id, content: item.content, sender_id: item.sender_id, channel_id: item.channel_id,
        parent_id: null, created_at: item.created_at,
        sender: { id: item.sender_id, name: item.sender_name, display_name: item.sender_name, avatar: item.sender_avatar ?? undefined },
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
                    {items.map((item) => <ThreadCard key={item.id} item={item} selfId={selfId} onReply={handleReply} />)}
                </div>
            )}
        </div>
    );
}
