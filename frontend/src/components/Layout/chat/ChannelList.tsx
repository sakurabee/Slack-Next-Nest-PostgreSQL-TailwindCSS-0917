'use client'

import { useChannel } from "@/hooks/useChannel";
import { useMessage } from "@/hooks/useMessage";
import type { ChannelMember, Channel } from "@/providers/channelProvider";
import { resolveMediaUrl } from "@/lib/utils";
import { useUserStatus } from "@/providers/userStatusContext";
// @author: jjs

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { chatPath } from "@/lib/channelSlug";

type Props = {
    type: string,
    channels: Channel[],
    onPlusClick?: () => void,
    onStartDmClick?: () => void,
    dmPeers?: ChannelMember[],
    onOpenDmWithPeer?: (userId: number) => void,
    /** Map from peer userId → existing DM channel id (for highlighting active DM) */
    peerChannelMap?: Record<number, number>;
}

function formatUnread(n: number): string { return n > 99 ? "99+" : String(n); }

function peerStatusClass(status?: string) {
    switch (status) {
        case "away": return "bg-amber-400";
        case "busy": return "bg-red-500";
        case "offline": return "bg-gray-400";
        default: return "bg-emerald-500";
    }
}

const ChannelList = ({ type, channels, onPlusClick, onStartDmClick, dmPeers, onOpenDmWithPeer, peerChannelMap }: Props) => {
    const [hover, setHover] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const router = useRouter();

    const currentChannel = useChannel().currentChannel;
    const setCurrentChannel = useChannel().setCurrentChannel;
    const unreadByChannel = useMessage().unreadByChannel;
    const { statuses } = useUserStatus();

    return (
        <div>
            <div
                className="v-center justify-between h-7 item-hover px-1 cursor-pointer"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
            >
                <div className="v-center flex-1" onClick={() => setCollapsed(!collapsed)}>
                    <Image width={8} height={8} className="fa-size mr-2" src={hover ? "/faCollapse.svg" : `/fa${type}s.svg`} alt="channels" />
                    <span>{type === "DirectMsg" ? "Direct messages" : `${type}s`}</span>
                </div>
                {hover && (
                    <div className="v-center gap-2">
                        {type === "Channel" && onPlusClick ? (
                            <button type="button" className="channel-action" onClick={() => onPlusClick()}>
                                <Image width={16} height={16} className="fa-size" src="/faPlus.svg" alt="add" />
                            </button>
                        ) : null}
                        {type === "DirectMsg" && onStartDmClick ? (
                            <button type="button" className="channel-action" onClick={() => onStartDmClick()}>
                                <Image width={16} height={16} className="fa-size" src="/faPlus.svg" alt="new DM" />
                            </button>
                        ) : null}
                        <button type="button" className="channel-action">
                            <Image width={16} height={16} className="fa-size rotate-90" src="/icons/threedots.svg" alt="more" />
                        </button>
                    </div>
                )}
            </div>

            {/* DM mode: unified peer list — one entry per person, highlights active, shows unread */}
            {!collapsed && type === "DirectMsg" &&
                (dmPeers ?? []).map((peer) => {
                    const label = peer.display_name || peer.name;
                    const avatar = resolveMediaUrl(peer.avatar ?? undefined) ?? "/sidebar/init-avatar.png";
                    const dmChannelId = peerChannelMap?.[peer.id];
                    const isActive = dmChannelId != null && currentChannel === dmChannelId;
                    const unread = dmChannelId != null ? (unreadByChannel[dmChannelId] ?? 0) : 0;

                    return (
                        <div
                            key={`peer-${peer.id}`}
                            className={`v-center h-8 px-1 pl-4 cursor-pointer item-hover gap-2 ${isActive ? "selected" : ""}`}
                            onClick={() => onOpenDmWithPeer?.(peer.id)}
                        >
                            <div className="relative h-5 w-5 shrink-0">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={avatar} alt="" className="h-5 w-5 rounded object-cover" />
                                <span
                                    className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-[#3f0e40] ${peerStatusClass(statuses[peer.id] ?? peer.status)}`}
                                />
                            </div>
                            <span className="truncate min-w-0 text-[13px] flex-1">{label}</span>
                            {unread > 0 && (
                                <span className="ml-1 inline-flex min-w-[18px] h-[18px] px-1 items-center justify-center rounded-full bg-[#e01e5a] text-[11px] text-white font-semibold">
                                    {formatUnread(unread)}
                                </span>
                            )}
                        </div>
                    );
                })}

            {/* Regular channel list */}
            {!collapsed && type !== "DirectMsg" &&
                channels.map((channel) => {
                    const isMember = channel.is_member !== false;
                    const isPrivate = !!channel.is_private;
                    return (
                        <div
                            key={channel.id}
                            title={!isMember ? "You don't have access to this private channel" : undefined}
                            className={`v-center h-7 px-1 pl-5 item-hover ${isMember ? "cursor-pointer" : "cursor-not-allowed opacity-60"} ${currentChannel === channel.id ? "selected" : ""}`}
                            onClick={() => {
                                if (!isMember) return;
                                setCurrentChannel(channel.id);
                                router.push(chatPath(channel.id, channel.isDM));
                            }}
                        >
                            {isPrivate ? (
                                <svg className="fa-size mr-2 shrink-0" width="8" height="8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z" />
                                </svg>
                            ) : (
                                <Image width={8} height={8} className="fa-size mr-2" src="/faChannel.svg" alt="channel" />
                            )}
                            <span className="truncate min-w-0 flex-1">{channel.displayName}</span>
                            {isMember && (unreadByChannel[channel.id] ?? 0) > 0 && (
                                <span className="ml-2 inline-flex min-w-[18px] h-[18px] px-1 items-center justify-center rounded-full bg-[#e01e5a] text-[11px] text-white font-semibold">
                                    {formatUnread(unreadByChannel[channel.id] ?? 0)}
                                </span>
                            )}
                        </div>
                    );
                })}
        </div>
    );
};

export default ChannelList;