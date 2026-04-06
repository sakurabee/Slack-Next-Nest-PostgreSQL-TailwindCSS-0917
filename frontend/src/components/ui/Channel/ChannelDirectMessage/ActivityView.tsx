"use client";

import { resolveMediaUrl } from "@/lib/utils";
import { ActivityFeedItem, formatTime, truncate } from "./dmUtils";

interface Props {
    items: ActivityFeedItem[];
    loading: boolean;
    selfId: number | null;
    highlight?: boolean;
    onOpenChannel: (channelId: number) => void;
}

export function ActivityView({ items, loading, selfId, highlight = false, onOpenChannel }: Props) {
    if (loading) return <div className="flex items-center justify-center h-full text-gray-400 text-sm">Loading…</div>;
    if (items.length === 0) return <div className="flex items-center justify-center h-full text-gray-400 text-sm">No recent activity.</div>;

    return (
        <div className="flex flex-col">
            {items.map((item) => {
                const avatarSrc = resolveMediaUrl(item.sender_avatar) ?? "/sidebar/init-avatar.png";
                const contextLabel = item.is_dm ? "Direct message" : `# ${item.channel_name}`;
                const isOwn = item.sender_id === selfId;
                const preview = isOwn ? `You: ${truncate(item.content)}` : truncate(item.content);
                return (
                    <div
                        key={item.id}
                        className="flex items-start gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                        onClick={() => onOpenChannel(item.channel_id)}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={avatarSrc} alt={item.sender_name} className="w-9 h-9 rounded-md mt-0.5 shrink-0 object-cover" />
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start mb-0.5">
                                <span className="text-xs text-gray-500 truncate">
                                    {item.is_dm ? "Direct message" : (
                                        <>Message in <span className="text-[#611f69] font-medium">{contextLabel}</span></>
                                    )}
                                </span>
                                <span className={`text-xs shrink-0 ml-2 ${highlight ? "text-red-500 font-semibold" : "text-gray-400"}`}>{formatTime(item.created_at)}</span>
                            </div>
                            <p className="text-sm font-semibold text-gray-900 leading-tight">{item.sender_name}</p>
                            <p className="text-sm text-gray-500 truncate">{preview}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
