"use client";

import { resolveMediaUrl } from "@/lib/utils";
import type { MentionUser } from "../MentionPicker";

const SPECIAL = [
    { tag: "@channel", label: "@channel", desc: "Notify everyone in this channel", color: "text-red-500" },
    { tag: "@everyone", label: "@everyone", desc: "Notify every user in the workspace", color: "text-orange-500" },
];

function statusDot(status?: string) {
    switch (status) {
        case "away": return "bg-amber-400";
        case "busy": return "bg-red-500";
        case "offline": return "bg-gray-400";
        default: return "bg-emerald-500";
    }
}

interface SpecialItemProps { item: typeof SPECIAL[0]; isActive: boolean; onSelect: (tag: string) => void }
export function SpecialMentionItem({ item, isActive, onSelect }: SpecialItemProps) {
    return (
        <button
            data-active={isActive}
            onMouseDown={(e) => { e.preventDefault(); onSelect(item.tag); }}
            className="group w-full flex items-center gap-2 px-3 py-1 text-left transition-colors hover:bg-[#0C5D9B]"
        >
            <span className="w-5 h-5 font-bold flex items-center justify-center rounded bg-gray-100 text-sm cursor-pointer group-hover:bg-white group-hover:text-[#0C5D9B]">@</span>
            <div className="flex-1 flex items-center gap-5 min-w-0 cursor-pointer">
                <span className={`text-sm font-semibold ${item.color} group-hover:text-white`}>{item.label}</span>
                <span className="block text-xs text-gray-500 truncate group-hover:text-white">{item.desc}</span>
            </div>
        </button>
    );
}

interface UserItemProps { user: MentionUser; isActive: boolean; onSelect: (tag: string) => void }
export function UserMentionItem({ user, isActive, onSelect }: UserItemProps) {
    const displayName = user.display_name ?? user.name ?? "Unknown";
    const tag = `@${(user.display_name ?? user.name ?? "").replace(/\s+/g, "")}`;
    const avatarSrc = resolveMediaUrl(user.avatar) ?? "/init-avatar.png";
    return (
        <button
            data-active={isActive}
            onMouseDown={(e) => { e.preventDefault(); onSelect(tag); }}
            className={`group w-full flex items-center gap-2 px-3 text-left transition-colors cursor-pointer ${isActive ? "bg-[#e8f0fe]" : "hover:bg-[#0C5D9B] hover:text-white"}`}
        >
            <div className="relative shrink-0">
                <img src={avatarSrc} alt="" className="w-5 h-5 rounded object-cover" />
                <span className={`absolute -right-0.5 -bottom-0.5 w-2.5 h-2.5 rounded-full border-2 border-white ${statusDot(user.status)}`} />
            </div>
            <div className="flex-1 min-w-0">
                <span className="py-1 text-[14px] font-bold text-gray-600 group-hover:text-white truncate block">{displayName}</span>
            </div>
        </button>
    );
}

export { SPECIAL };
