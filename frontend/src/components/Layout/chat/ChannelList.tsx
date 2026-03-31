'use client'

import { useChannel } from "@/hooks/useChannel";
import { useMessage } from "@/hooks/useMessage";
import type { ChannelMember } from "@/providers/channelProvider";
import { resolveMediaUrl } from "@/lib/assetUrl";
// @author: jjs

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Channel = {
    id: number;
    name: string;
    isDM: boolean;
    isPrivate?: boolean;
    displayName: string;
};

type Props = {
    type: string,
    channels: Channel[],
    onPlusClick?: () => void,
    onStartDmClick?: () => void,
    dmPeers?: ChannelMember[],
    onOpenDmWithPeer?: (userId: number) => void,
}

function peerStatusClass(status?: string) {
    switch (status) {
        case "away":
            return "bg-amber-400";
        case "busy":
            return "bg-red-500";
        case "offline":
            return "bg-gray-400";
        default:
            return "bg-emerald-500";
    }
}


const ChannelList = ({ type, channels, onPlusClick, onStartDmClick, dmPeers, onOpenDmWithPeer }: Props) => {
    const [hover, setHover] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const router = useRouter();

    const currentChannel = useChannel().currentChannel;
    const setCurrentChannel = useChannel().setCurrentChannel;
    const unreadByChannel = useMessage().unreadByChannel;


    return (
        <div>
            <div
                className="v-center justify-between h-7 item-hover px-1 cursor-pointer"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
            >
                <div className="v-center flex-1" onClick={() => setCollapsed(!collapsed)}>
                    <Image width={8} height={8} className="fa-size mr-2" src={hover ? "/faCollapse.svg" : `/fa${type}s.svg`} alt="channels" />
                    <span>{type}s</span>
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
                                <Image width={16} height={16} className="fa-size" src="/faPlus.svg" alt="start direct message" />
                            </button>
                        ) : null}
                        <button type="button" className="channel-action">
                            <Image width={16} height={16} className="fa-size rotate-90" src="/icons/threedots.svg" alt="more" />
                        </button>
                    </div>
                )}
            </div>
            {!collapsed && type === "DirectMsg" && (dmPeers?.length ?? 0) > 0 ? (
                <div className="pl-2 pb-1 text-[11px] uppercase tracking-wide text-white/50">People</div>
            ) : null}
            {!collapsed &&
                type === "DirectMsg" &&
                (dmPeers ?? []).map((peer) => {
                    const label = peer.display_name || peer.name;
                    const avatar = resolveMediaUrl(peer.avatar ?? undefined) ?? "/sidebar/init-avatar.png";
                    return (
                        <div
                            key={`peer-${peer.id}`}
                            className="v-center h-8 px-1 pl-4 cursor-pointer item-hover gap-2"
                            onClick={() => onOpenDmWithPeer?.(peer.id)}
                        >
                            <div className="relative h-5 w-5 shrink-0">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={avatar} alt="" className="h-5 w-5 rounded object-cover" />
                                <span
                                    className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-[#3f0e40] ${peerStatusClass(peer.status)}`}
                                />
                            </div>
                            <span className="truncate min-w-0 text-[13px]">{label}</span>
                        </div>
                    );
                })}
            {!collapsed && type === "DirectMsg" && channels.length > 0 ? (
                <div className="pl-2 pt-2 pb-1 text-[11px] uppercase tracking-wide text-white/50">Conversations</div>
            ) : null}
            {!collapsed &&
                channels.map((channel) => (
                    <div
                        key={channel.id}
                        className={` v-center h-7 px-1 pl-5 cursor-pointer item-hover ${currentChannel === channel.id ? "selected" : ""}`}
                        onClick={() => {
                            setCurrentChannel(channel.id);
                            router.push(`/chat/${channel.id}`);
                        }}
                    >
                        <Image width={8} height={8} className="fa-size mr-2" src="/faChannel.svg" alt="channel" />
                        <span className="truncate min-w-0">{channel.displayName}</span>
                        {(unreadByChannel[channel.id] ?? 0) > 0 && (
                            <span className="ml-2 inline-flex min-w-[18px] h-[18px] px-1 items-center justify-center rounded-full bg-[#e01e5a] text-[11px] text-white font-semibold">
                                {unreadByChannel[channel.id]}
                            </span>
                        )}
                    </div>
                ))}
        </div>
    );
};

export default ChannelList;