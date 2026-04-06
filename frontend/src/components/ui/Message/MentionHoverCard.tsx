"use client";

import { useRef } from "react";
import { resolveMediaUrl } from "@/lib/utils";
import { MentionUser } from "@/components/ui/Message/MentionPicker";
import { useChannel } from "@/hooks/useChannel";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";
import { chatPath } from "@/lib/channelSlug";
import { BooleanLiteral } from "typescript";

type Props = {
    user: MentionUser;
    anchorRect: DOMRect;
    /** Called when the mouse leaves the card (after a short grace delay) */
    onMouseLeave: () => void;
    isHoverMention: Boolean;
    /** Called when the mouse enters the card — cancels any pending close */
    onMouseEnter: () => void;
    onViewProfile: () => void;
    onClose: () => void;
};

function statusDot(status?: string) {
    switch (status) {
        case "away": return "bg-amber-400";
        case "busy": return "bg-red-500";
        case "offline": return "bg-gray-400";
        default: return "bg-emerald-500";
    }
}

function localTime() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " local time";
}

export default function MentionHoverCard({ user, anchorRect, isHoverMention, onMouseLeave, onMouseEnter, onViewProfile, onClose }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const { currentWorkspaceId, refreshChannels, refreshPeers, setCurrentChannel } = useChannel();

    const CARD_WIDTH = 330;

    // Position ABOVE the anchor span
    const top = anchorRect.top - 8; // will use transform to shift up
    const left = Math.min(anchorRect.left, window.innerWidth - CARD_WIDTH - 8);

    const style: React.CSSProperties = {
        position: "fixed",
        // Anchor to bottom of card = top of span
        top: anchorRect.top,
        left,
        transform: "translateY(calc(-100% - 8px))",
        zIndex: 9999,
        width: CARD_WIDTH,
    };

    const displayName = user.display_name ?? user.name ?? "Unknown";
    const avatarSrc = resolveMediaUrl(user.avatar) ?? "/init-avatar.png";

    const handleMessage = async () => {
        onClose();
        if (!currentWorkspaceId) return;
        try {
            const res = await api.post<{ ok?: boolean; channel?: { id: number } }>(
                "/channel/dm",
                { peer_user_id: user.id, workspace_id: currentWorkspaceId }
            );
            if (!res?.channel?.id) return;
            await refreshChannels();
            await refreshPeers();
            setCurrentChannel(res.channel.id);
            router.push(chatPath(res.channel.id, true));
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div
            ref={ref}
            style={style}
            className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            {/* Top section — avatar + name */}
            <div className="flex items-center gap-3 p-4 pb-5 border-b border-gray-300">
                <div className="relative shrink-0 ">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={avatarSrc}
                        alt={displayName}
                        className="w-18 h-18 rounded-lg object-cover cursor-pointer"
                        onClick={onViewProfile}
                    />
                </div>
                <div className="flex-1 min-w-0">
                    <button
                        onClick={onViewProfile}
                        className="relative text-sm  font-black text-[#1d1c1d] hover:underline text-left leading-tight"
                    >
                        {displayName}
                        <span className={`absolute -right-5 bottom-0.5 w-3 h-3 rounded-full border-2 border-white ${statusDot(user.status)}`} />
                    </button>
                    {user.status && user.status !== "online" && user.status !== "offline" && (
                        <p className="text-[13px] text-gray-500 mt-0.5 truncate">{user.status}</p>
                    )}
                </div>
            </div>

            {/* Local time */}
            <div className="flex items-center gap-2 px-4 pb-3 pt-3 text-sm text-gray-800">
                <span>
                    <img src="/images/profilePanel/clock.svg" alt="" className="w-5 h-5" />
                </span>
                <span>{localTime()}</span>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 px-4 pb-4">
                {isHoverMention ? <button
                    onClick={handleMessage}
                    className="flex items-center w-full justify-center gap-1.5 px-3 py-1.5 border border-gray-400 rounded-lg text-[13px] h-7 font-semibold text-[#1d1c1d] hover:bg-gray-100 transition cursor-pointer"
                >
                    Set a status
                </button> :
                    <div className="flex justify-center gap-2">

                        <button
                            onClick={handleMessage}
                            className="flex items-center gap-1.5 px-3 h-7 py-1.5 border border-gray-400 rounded-lg text-[13px] font-semibold text-[#1d1c1d] hover:bg-gray-100 transition cursor-pointer"
                        >
                            <span>
                                <img src="/images/profilePanel/message.svg" alt="" className="w-5 h-5" />
                            </span> Message
                        </button>
                        <button
                            className="flex items-center gap-1.5 px-3 h-7 py-1.5 border border-gray-400 rounded-lg text-[13px] font-semibold text-[#1d1c1d] hover:bg-gray-100 transition cursor-pointer"
                        >
                            <span>
                                <img src="/images/profilePanel/resiba.svg" alt="" className="w-5 h-5" />
                            </span> Huddle <span className="text-[10px] text-gray-400">▾</span>
                        </button>
                        <button
                            className="flex items-center gap-1.5 px-3 h-7 py-1.5 border border-gray-400 rounded-lg text-[13px] font-semibold text-[#1d1c1d] hover:bg-gray-100 transition cursor-pointer"
                        >
                            <span>
                                <img src="/images/profilePanel/plusUser.svg" alt="" className="w-5 h-5" />
                            </span> VIP
                        </button>
                    </div>
                }
            </div>
        </div>
    );
}
