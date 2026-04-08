"use client";

import Image from "next/image";
import { resolveMediaUrl } from "@/lib/utils";
import { useUserStatus } from "@/providers/userStatusContext";
import type { ChannelMember } from "@/providers/channelProvider";
import { useState } from "react";
import {FiX} from "react-icons/fi";

function peerStatusClass(status?: string) {
    switch (status) { case "away": return "bg-amber-400"; case "busy": return "bg-red-500"; case "offline": return "bg-gray-400"; default: return "bg-emerald-500"; }
}
function formatUnread(n: number): string { return n > 99 ? "99+" : String(n); }

type Props = { peer: ChannelMember; onInviteClick?: () => void; isActive: boolean; unread: number; onClick: () => void };

export function DmPeerItem({ peer, isActive, unread, onClick }: Props) {
    const { statuses } = useUserStatus();
    const label = peer.display_name || peer.name;
    const avatar = resolveMediaUrl(peer.avatar ?? undefined) ?? "/sidebar/init-avatar.png";
    const [tagpDelete, setTagpDelete] = useState(false);

    return (
        <div onMouseEnter={()=>{setTagpDelete(true)}} onMouseLeave={()=>{setTagpDelete(false)}}
        className={`v-center h-8  hover:bg-[#5e3660] hover:rounded-md hover:text-gray-300 px-1 pl-4 cursor-pointer gap-2 ${isActive ? "selected text-gray-300" : ""}`} onClick={onClick}>
            <div className="relative h-5 w-5 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatar} alt="" className="h-4 w-4 rounded object-cover" />
                <span className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-[#3f0e40] ${peerStatusClass(statuses[peer.id] ?? peer.status)}`} />
            </div>
            <span className="truncate  min-w-0 text-[14px] font-semibold flex-1">{label}</span>
            {unread > 0 && <span className="ml-1 inline-flex min-w-[18px] h-[18px] px-1 items-center justify-center rounded-full bg-[#e9bcfa] text-[11px] text-white font-semibold">{formatUnread(unread)}</span>}
            {tagpDelete&&(< FiX className="w-5 h-5 rounded-sm hover:bg-[#69406b]" />)}
        </div>
    );
}
