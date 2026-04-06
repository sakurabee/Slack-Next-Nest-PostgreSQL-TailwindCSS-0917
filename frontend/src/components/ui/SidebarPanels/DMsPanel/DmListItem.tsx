"use client";

import { resolveMediaUrl } from "@/lib/utils";

type Peer = { id: number; name: string; display_name?: string | null; email: string; avatar?: string | null; status?: string | null };

type Props = {
    peer: Peer;
    preview: string;
    time: string;
    unread: number;
    onClick: () => void;
};

export function DmListItem({ peer, preview, time, unread, onClick }: Props) {
    const isOnline = peer.status === "online" || peer.status === "away";
    const avatarSrc = resolveMediaUrl(peer.avatar) ?? "/sidebar/init-avatar.png";

    return (
        <div className="flex items-center w-full gap-3 p-4 border-[#643b65] border-b-white hover:bg-[#643b65] cursor-pointer" onClick={onClick}>
            <div className="relative shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatarSrc} alt={peer.name} className="w-11 h-11 rounded-md object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/sidebar/init-avatar.png"; }} />
                <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#3b0f3c] ${isOnline ? "bg-green-400" : "bg-gray-500"}`} />
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                    <span className="text-md font-semibold text-gray-200 truncate">{peer.display_name || peer.name}</span>
                    {time && <span className="text-sm text-gray-300 shrink-0 ml-1">{time}</span>}
                </div>
                <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-300 truncate">{preview || peer.email}</p>
                    {unread > 0 && <span className="ml-1 shrink-0 bg-white text-[#3b0f3c] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">{unread}</span>}
                </div>
            </div>
        </div>
    );
}
