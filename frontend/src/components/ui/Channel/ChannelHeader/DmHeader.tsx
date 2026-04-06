"use client";

import { resolveMediaUrl } from "@/lib/utils";

type Peer = { avatar?: string | null; status?: string | null; display_name?: string | null; name?: string };

function peerStatusClass(status?: string) {
    switch (status) {
        case "away": return "bg-amber-400";
        case "busy": return "bg-red-500";
        case "offline": return "bg-gray-400";
        default: return "bg-emerald-500";
    }
}

export function DmHeader({ peer, title }: { peer: Peer | null | undefined; title: string }) {
    const dmAvatar = resolveMediaUrl(peer?.avatar ?? undefined) ?? "/sidebar/init-avatar.png";
    return (
        <div className="flex items-center gap-2 cursor-pointer">
            <div className="relative h-6 w-6 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={dmAvatar} alt="" className="h-6 w-6 rounded object-cover" />
                <span className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-white ${peerStatusClass(peer?.status ?? undefined)}`} />
            </div>
            <h1 className="font-semibold text-lg">{title}</h1>
        </div>
    );
}
