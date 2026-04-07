"use client";

import MessageItem from "@/components/ui/Message/MessageItem";
import { ChannelMessage } from "@/types/message";
import { MentionUser } from "@/components/ui/Message/MentionPicker";

type Props = {
    group: { key: string; label: string; items: ChannelMessage[] };
    highlightMessageId: number | null;
    activeHighlight: number | null;
    highlightRef: React.RefObject<HTMLDivElement | null>;
    channelMembers: MentionUser[];
    bookmarkedIds: Set<number>;
    onToggleBookmark: (id: number) => void;
};

export function DateGroup({ group, highlightMessageId, activeHighlight, highlightRef, channelMembers, bookmarkedIds, onToggleBookmark }: Props) {
    return (
        <div key={group.key} className="relative">
            <div className="sticky top-0 z-20 flex justify-center py-3">
                <span className="rounded-full font-sans border border-[#e0e0e0] bg-[var(--background)] px-4 py-0.5 text-[14px] font-semibold text-gray-700 shadow-sm cursor-pointer">{group.label}</span>
            </div>
            {group.items.map((item) => (
                <div key={item.id} ref={item.id === highlightMessageId ? highlightRef : undefined} className={item.id === activeHighlight ? "bg-black/10 rounded transition-colors duration-500" : ""}>
                    {item.is_system ? (
                        <div className="flex items-center gap-2 px-5 py-2 text-[13px] text-[#616061]">
                            <svg className="w-4 h-4 shrink-0 text-[#1d9bd1]" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                <path d="M10 2a8 8 0 1 0 0 16A8 8 0 0 0 10 2zm1 11H9v-2h2v2zm0-4H9V7h2v4z" />
                            </svg>
                            <span>{item.content}</span>
                        </div>
                    ) : (
                        <MessageItem message={item} members={channelMembers} isBookmarked={bookmarkedIds.has(item.id)} onToggleBookmark={onToggleBookmark} />
                    )}
                </div>
            ))}
        </div>
    );
}
