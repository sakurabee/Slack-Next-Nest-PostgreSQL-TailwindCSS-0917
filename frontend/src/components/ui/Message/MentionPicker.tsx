"use client";

import { useEffect, useRef } from "react";
import { resolveMediaUrl } from "@/lib/assetUrl";

export type MentionUser = {
    id: number;
    name?: string;
    display_name?: string | null;
    avatar?: string | null;
    status?: string;
};

type MentionPickerProps = {
    query: string;
    users: MentionUser[];
    onSelect: (mention: string) => void;
    onClose: () => void;
};

const SPECIAL = [
    { tag: "@channel", label: "@channel", desc: "Notify everyone in this channel", color: "text-red-500" },
    { tag: "@everyone", label: "@everyone", desc: "Notify every user in the workspace", color: "text-orange-500" },
];

export default function MentionPicker({ query, users, onSelect, onClose }: MentionPickerProps) {
    const ref = useRef<HTMLDivElement>(null);
    const q = query.toLowerCase();

    const filteredSpecial = SPECIAL.filter((s) => s.tag.includes(q) || q === "");
    const filteredUsers = users.filter((u) => {
        const name = (u.display_name ?? u.name ?? "").toLowerCase();
        return name.includes(q) || q === "";
    });

    const hasResults = filteredSpecial.length > 0 || filteredUsers.length > 0;

    // Close on outside click
    useEffect(() => {
        function handler(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) onClose();
        }
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [onClose]);

    if (!hasResults) return null;

    function statusDot(status?: string) {
        switch (status) {
            case "away": return "bg-amber-400";
            case "busy": return "bg-red-500";
            case "offline": return "bg-gray-400";
            default: return "bg-emerald-500";
        }
    }

    return (
        <div
            ref={ref}
            className="absolute bottom-full left-0 mb-1 w-72 max-h-64 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-lg z-50"
        >
            {/* Special mentions */}
            {filteredSpecial.map((s) => (
                <button
                    key={s.tag}
                    onMouseDown={(e) => { e.preventDefault(); onSelect(s.tag); }}
                    className="w-full flex items-center gap-2 px-3 py-2 hover:bg-[#f8f8f8] text-left"
                >
                    <span className="w-7 h-7 flex items-center justify-center rounded bg-gray-100 text-sm">@</span>
                    <div className="flex-1 min-w-0">
                        <span className={`text-sm font-semibold ${s.color}`}>{s.label}</span>
                        <p className="text-xs text-gray-500 truncate">{s.desc}</p>
                    </div>
                </button>
            ))}

            {/* User mentions */}
            {filteredUsers.map((u) => {
                const displayName = u.display_name ?? u.name ?? "Unknown";
                const tag = `@${(u.display_name ?? u.name ?? "").replace(/\s+/g, "")}`;
                const avatarSrc = resolveMediaUrl(u.avatar) ?? "/init-avatar.png";
                return (
                    <button
                        key={u.id}
                        onMouseDown={(e) => { e.preventDefault(); onSelect(tag); }}
                        className="w-full flex items-center gap-2 px-3 py-2 hover:bg-[#f8f8f8] text-left"
                    >
                        <div className="relative shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={avatarSrc} alt="" className="w-7 h-7 rounded object-cover" />
                            <span className={`absolute -right-0.5 -bottom-0.5 w-2.5 h-2.5 rounded-full border-2 border-white ${statusDot(u.status)}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <span className="text-sm font-medium text-[#1d1c1d] truncate block">{displayName}</span>
                        </div>
                    </button>
                );
            })}
        </div>
    );
}
