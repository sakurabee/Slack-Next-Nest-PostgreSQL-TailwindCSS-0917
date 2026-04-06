"use client";

import { resolveMediaUrl } from "@/lib/utils";
import MessageInput from "@/components/ui/Message/MessageInput";

type ThreadItem = {
    id: number; channel_id: number; channel_name: string; is_dm: boolean;
    content: string; sender_id: number; sender_name: string; sender_avatar: string | null;
    created_at: string; reply_count: number;
    latest_reply: { id: number; content: string; sender_name: string; sender_avatar: string | null; created_at: string } | null;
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

type Props = { item: ThreadItem; selfId: number | null; onReply: (item: ThreadItem) => void };

export function ThreadCard({ item, selfId, onReply }: Props) {
    const avatarSrc = resolveMediaUrl(item.sender_avatar) ?? "/sidebar/init-avatar.png";
    const latestAvatarSrc = item.latest_reply ? (resolveMediaUrl(item.latest_reply.sender_avatar) ?? "/sidebar/init-avatar.png") : null;
    const isOwn = item.sender_id === selfId;

    return (
        <div className="px-6 py-5">
            <div className="mb-2">
                <span className="text-[13px] font-semibold text-[#1d1c1d]">{item.is_dm ? "Direct message" : `# ${item.channel_name}`}</span>
            </div>
            <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
                <div className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={avatarSrc} alt={item.sender_name} className="w-9 h-9 rounded-md object-cover shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 mb-0.5">
                            <span className="font-semibold text-[15px] text-[#1d1c1d]">{isOwn ? "You" : item.sender_name}</span>
                            <span className="text-xs text-gray-400">{formatTime(item.created_at)}</span>
                        </div>
                        <p className="text-[15px] text-[#1d1c1d] whitespace-pre-wrap break-words">{item.content}</p>
                    </div>
                </div>
                {item.latest_reply && (
                    <div className="flex items-start gap-3 px-4 py-3 bg-gray-50 border-t border-gray-100 hover:bg-gray-100 cursor-pointer" onClick={() => onReply(item)}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={latestAvatarSrc!} alt={item.latest_reply.sender_name} className="w-8 h-8 rounded-md object-cover shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                            <div className="flex items-baseline gap-2 mb-0.5">
                                <span className="font-semibold text-[14px] text-[#1d1c1d]">{item.latest_reply.sender_name === item.sender_name && isOwn ? "You" : item.latest_reply.sender_name}</span>
                                <span className="text-xs text-gray-400">{formatTime(item.latest_reply.created_at)}</span>
                            </div>
                            <p className="text-[14px] text-gray-600 truncate">{item.latest_reply.content}</p>
                        </div>
                    </div>
                )}
                <div className="border-t border-gray-100 px-4 py-2 flex items-center gap-2">
                    <button onClick={() => onReply(item)} className="text-xs text-[#1264a3] hover:underline font-medium">{item.reply_count} {item.reply_count === 1 ? "reply" : "replies"}</button>
                </div>
                <div className="border-t border-gray-100 px-2 pb-2">
                    <MessageInput placeholder="Reply…" parentId={item.id} channelId={item.channel_id} />
                </div>
            </div>
        </div>
    );
}
