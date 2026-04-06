"use client";

import { resolveMediaUrl } from "@/lib/utils";

type WorkspaceUser = { id: number; name: string; display_name?: string | null; avatar?: string | null; status?: string | null; email: string };

function statusDotClass(status?: string | null) {
    switch (status) { case "away": return "bg-amber-400"; case "busy": return "bg-red-500"; case "offline": return "bg-gray-400"; default: return "bg-emerald-500"; }
}
function statusLabel(status?: string | null) {
    switch (status) { case "away": return "Away"; case "busy": return "Busy"; case "offline": return "Offline"; default: return "Active"; }
}

type Props = { user: WorkspaceUser; selfAvatar?: string | null; bgImage: string; isHovered: boolean; onHover: (id: number | null) => void; onClick: () => void };

export function HuddleUserCard({ user, selfAvatar, bgImage, isHovered, onHover, onClick }: Props) {
    const avatarSrc = resolveMediaUrl(user.avatar) ?? "/sidebar/init-avatar.png";
    const label = user.display_name || user.name;

    return (
        <div className="relative bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition-shadow" onMouseEnter={() => onHover(user.id)} onMouseLeave={() => onHover(null)} onClick={onClick}>
            <div className="relative h-[134px] bg-gray-100 flex items-center justify-center overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={bgImage} alt="" className="w-full h-full object-cover" />
                <div className="absolute flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={resolveMediaUrl(selfAvatar ?? undefined) ?? "/sidebar/init-avatar.png"} className="w-14 h-14 md:w-16 md:h-16 rounded-xl" alt="" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={avatarSrc} className="w-14 h-14 md:w-16 md:h-16 rounded-xl shadow-lg" alt="" />
                </div>
            </div>
            <div className="px-3 py-2 h-10 flex items-center justify-between">
                <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-[15px] font-semibold text-[#1d1c1d] truncate">{label}</span>
                    <span className={`w-2 h-2 rounded-full shrink-0 ${statusDotClass(user.status)}`} />
                </div>
                {isHovered && (
                    <button onClick={(e) => { e.stopPropagation(); onClick(); }} className="shrink-0 ml-2 mt-6 px-3 py-1.5 border border-gray-300 rounded-lg text-[15px] font-sans font-bold text-[#312f31] cursor-pointer hover:shadow transition-colors">
                        Start Huddle
                    </button>
                )}
            </div>
            <div className="px-3 pb-2 text-[12px] text-gray-500">{statusLabel(user.status)}</div>
        </div>
    );
}
