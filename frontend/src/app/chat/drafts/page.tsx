"use client";

import { useEffect, useState, useCallback } from "react";
import { api } from "@/services/api";
import { resolveMediaUrl } from "@/lib/utils";
import { useChannel } from "@/hooks/useChannel";
import { useRouter } from "next/navigation";
import { chatPath } from "@/lib/channelSlug";

type SentMessage = {
    id: number;
    channel_id: number;
    channel_name: string;
    is_dm: boolean;
    content: string;
    sender_id: number;
    sender_name: string;
    sender_avatar: string | null;
    created_at: string;
};

type Tab = "drafts" | "scheduled" | "sent";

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

function groupByDate(messages: SentMessage[]): { label: string; items: SentMessage[] }[] {
    const groups: Map<string, SentMessage[]> = new Map();
    for (const m of messages) {
        const d = new Date(m.created_at);
        const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push(m);
    }
    return Array.from(groups.entries()).map(([, items]) => ({
        label: formatDateGroup(items[0].created_at),
        items,
    }));
}

export default function DraftsPage() {
    const [tab, setTab] = useState<Tab>("drafts");
    const [sentMessages, setSentMessages] = useState<SentMessage[]>([]);
    const [sentLoading, setSentLoading] = useState(false);
    const [bannerDismissed, setBannerDismissed] = useState(false);
    const { setCurrentChannel } = useChannel();
    const router = useRouter();

    const fetchSent = useCallback(() => {
        setSentLoading(true);
        const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
        const url = wsId ? `/messages/sent?workspace_id=${wsId}` : '/messages/sent';
        api.get<{ ok: boolean; items: SentMessage[] }>(url)
            .then((res) => { if (res?.ok) setSentMessages(res.items ?? []); })
            .catch(console.error)
            .finally(() => setSentLoading(false));
    }, []);

    useEffect(() => {
        if (tab === "sent") fetchSent();
    }, [tab, fetchSent]);

    const handleOpenChannel = (channelId: number) => {
        setCurrentChannel(channelId);
        router.push(chatPath(channelId, false));
    };

    const groups = groupByDate(sentMessages);

    return (
        <div className="h-full overflow-y-auto bg-white">
            {/* Header */}
            <div className="px-5 pt-3 pb-0 border-b border-gray-200">
                <h1 className="text-[18px] font-bold text-[#1d1c1d] mb-3">Drafts &amp; sent</h1>
                {/* Tabs */}
                <div className="flex gap-5">
                    {(["drafts", "scheduled", "sent"] as Tab[]).map((t) => (
                        <button
                            key={t}
                            onClick={() => setTab(t)}
                            className={`px-4 py-2 text-[15px] font-medium capitalize border-b-2 transition-colors cursor-pointer ${tab === t
                                ? "border-[#611f69] text-[#1d1c1d]"
                                : "border-transparent text-gray-500 hover:text-[#1d1c1d]"
                                }`}
                        >
                            {t.charAt(0).toUpperCase() + t.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="px-6 py-5 space-y-5">
                {/* Banner */}
                {!bannerDismissed && (
                    <div className="relative rounded-xl bg-[#f7d59e31] p-5 flex items-center justify-between overflow-hidden">
                        <button
                            onClick={() => setBannerDismissed(true)}
                            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-lg leading-none cursor-pointer"
                            aria-label="Dismiss"
                        >✕</button>
                        <div className="max-w-[75%]">
                            <h2 className="text-[18px] font-bold text-[#1d1c1d] mb-1">All your outgoing messages</h2>
                            <p className="text-[16px] text-gray-800">Everything you send, draft, and schedule can now be found here.</p>
                        </div>
                        {/* Envelope illustration */}
                        <div className="w-[100px] h-[70px] shrink-0 flex items-center justify-center mr-5 text-5xl select-none">
                            <img src="/images/chats/invitition.png" alt="sdf" />
                        </div>
                    </div>
                )}

                {/* Drafts tab */}
                {tab === "drafts" && (
                    <div className="flex flex-col items-center justify-center gap-4">

                        <img src="/images/chats/pencil.svg" alt="sdf" className="w-55 h-25" />
                        <h2 className="text-[18px] font-bold text-[#1d1c1d]">Draft messages to send when you're ready</h2>
                        <p className="text-[14px] text-gray-500 text-center max-w-sm">
                            Start typing a message anywhere, then find it here. Re-read, revise, and send whenever you'd like.
                        </p>
                        <button className="mt-2 px-4 py-2 border border-gray-300 rounded-md text-[14px] font-medium text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer">
                            New Message
                        </button>
                    </div>
                )}

                {/* Scheduled tab */}
                {tab === "scheduled" && (
                    <div className="flex flex-col items-center justify-center py-16 gap-4">
                        <div className="text-7xl select-none">🕐</div>
                        <h2 className="text-[18px] font-bold text-[#1d1c1d]">Write now, send later</h2>
                        <p className="text-[14px] text-gray-500 text-center max-w-sm">
                            Schedule messages to be sent at a later time, or another day altogether. They'll wait here until they're delivered.
                        </p>
                        <button className="mt-2 px-4 py-2 border border-gray-300 rounded-md text-[14px] font-medium text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer">
                            Start New Message
                        </button>
                    </div>
                )}

                {/* Sent tab */}
                {tab === "sent" && (
                    sentLoading ? (
                        <div className="flex items-center justify-center py-16 text-gray-400 text-sm">Loading…</div>
                    ) : sentMessages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 gap-3 text-gray-400">
                            <span className="text-5xl">📤</span>
                            <p className="text-sm">No sent messages yet.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {groups.map((group) => (
                                <div key={group.label}>
                                    <p className="text-[13px] font-semibold text-gray-500 mb-2">{group.label}</p>
                                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                                        {group.items.map((msg) => {
                                            const avatarSrc = resolveMediaUrl(msg.sender_avatar) ?? "/sidebar/init-avatar.png";
                                            return (
                                                <div
                                                    key={msg.id}
                                                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
                                                    onClick={() => handleOpenChannel(msg.channel_id)}
                                                >
                                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                                    <img src={avatarSrc} alt={msg.sender_name} className="w-9 h-9 rounded-md object-cover shrink-0" />
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-[14px] font-semibold text-[#1d1c1d] truncate">
                                                            {msg.is_dm ? msg.sender_name : `#${msg.channel_name}`}
                                                        </p>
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
                    )
                )}
            </div>
        </div>
    );
}
