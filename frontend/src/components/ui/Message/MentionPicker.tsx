"use client";

import { useEffect, useRef, useImperativeHandle, forwardRef } from "react";
import { resolveMediaUrl } from "@/lib/utils";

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
    activeIndex: number;
};

export type MentionPickerHandle = {
    /** Total number of items currently visible */
    itemCount: () => number;
    /** Select the item at the given index */
    selectAt: (index: number) => void;
};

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

const MentionPicker = forwardRef<MentionPickerHandle, MentionPickerProps>(
    function MentionPicker({ query, users, onSelect, onClose, activeIndex }, ref) {
        const containerRef = useRef<HTMLDivElement>(null);
        const q = query.toLowerCase();

        const filteredSpecial = SPECIAL.filter((s) => s.tag.includes(q) || q === "");
        const filteredUsers = users.filter((u) => {
            const name = (u.display_name ?? u.name ?? "").toLowerCase();
            return name.includes(q) || q === "";
        });

        // Flat list of all items for index-based selection
        const allItems: string[] = [
            ...filteredSpecial.map((s) => s.tag),
            ...filteredUsers.map((u) => `@${(u.display_name ?? u.name ?? "").replace(/\s+/g, "")}`),
        ];

        useImperativeHandle(ref, () => ({
            itemCount: () => allItems.length,
            selectAt: (index: number) => {
                const tag = allItems[index];
                if (tag) onSelect(tag);
            },
        }));

        // Scroll active item into view
        useEffect(() => {
            if (!containerRef.current) return;
            const active = containerRef.current.querySelector<HTMLElement>("[data-active='true']");
            active?.scrollIntoView({ block: "nearest" });
        }, [activeIndex]);

        // Close on outside click
        useEffect(() => {
            function handler(e: MouseEvent) {
                if (containerRef.current && !containerRef.current.contains(e.target as Node)) onClose();
            }
            document.addEventListener("mousedown", handler);
            return () => document.removeEventListener("mousedown", handler);
        }, [onClose]);

        const hasResults = filteredSpecial.length > 0 || filteredUsers.length > 0;
        if (!hasResults) return null;

        let itemIdx = 0;

        return (
            <div
                ref={containerRef}
                className="absolute bottom-full left-0 mb-1 w-130 bg-gray-100 border pt-2 border-gray-200 rounded-lg shadow-lg z-50 flex flex-col"
                style={{ maxHeight: "320px" }}
            >
                {/* Scrollable content area */}
                <div className="overflow-y-auto flex-1" style={{ maxHeight: "calc(320px - 52px)" }}>
                    {/* Special mentions */}
                    {filteredSpecial.map((s) => {
                        const idx = itemIdx++;
                        const isActive = idx === activeIndex;
                        return (
                            <button
                                key={s.tag}
                                data-active={isActive}
                                onMouseDown={(e) => { e.preventDefault(); onSelect(s.tag); }}
                                className="group w-full flex items-center gap-2 px-3 py-1 text-left transition-colors hover:bg-[#0C5D9B]"
                            >
                                <span className="w-5 h-5 font-bold flex items-center justify-center rounded bg-gray-100 text-sm cursor-pointer group-hover:bg-white group-hover:text-[#0C5D9B]">
                                    @
                                </span>

                                <div className="flex-1 flex items-center gap-5 min-w-0 cursor-pointer">
                                    <span className={`text-sm font-semibold ${s.color} group-hover:text-white`}>
                                        {s.label}
                                    </span>
                                    <span className="block text-xs text-gray-500 truncate group-hover:text-white">
                                        {s.desc}
                                    </span>
                                </div>
                            </button>
                        );
                    })}
                    
                    {/* User mentions */}
                    {filteredUsers.map((u) => {
                        const idx = itemIdx++;
                        const isActive = idx === activeIndex;
                        const displayName = u.display_name ?? u.name ?? "Unknown";
                        const tag = `@${(u.display_name ?? u.name ?? "").replace(/\s+/g, "")}`;
                        const avatarSrc = resolveMediaUrl(u.avatar) ?? "/init-avatar.png";

                        return (
                            <button
                                key={u.id}
                                data-active={isActive}
                                onMouseDown={(e) => { e.preventDefault(); onSelect(tag); }}
                                className={`group w-full flex items-center gap-2 px-3 text-left transition-colors cursor-pointer ${isActive ? "bg-[#e8f0fe]" : "hover:bg-[#0C5D9B] hover:text-white"}`}
                            >
                                <div className="relative shrink-0">
                                    <img src={avatarSrc} alt="" className="w-5 h-5 rounded object-cover" />
                                    <span className={`absolute -right-0.5 -bottom-0.5 w-2.5 h-2.5 rounded-full border-2 border-white ${statusDot(u.status)}`} />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <span className="py-1 text-[14px] font-bold text-gray-600 group-hover:text-white truncate block">
                                        {displayName}
                                    </span>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Fixed bottom navigation section - MODIFIED TO BE FIXED */}
                <div className="px-3 py-2 mt-1 bg-gray-200 rounded-b-lg flex-shrink-0 sticky bottom-0">
                    <div className="flex items-center gap-3 text-[11px] text-gray-600">
                        <span className="flex items-center">
                            <kbd className="px-1.5 py-0.5">↑</kbd>
                            <kbd className="px-1.5 py-0.5">↓</kbd>
                            <span>to navigate</span>
                        </span>
                        <span className="flex items-center gap-1">
                            <kbd className="px-1.5 py-0.5">↻</kbd>
                            <span>to select</span>
                        </span>
                        <span>
                            <kbd className="px-1.5 py-0.5 font-bold">esc</kbd>
                            <span>to dismiss</span>
                        </span>
                    </div>
                </div>
            </div>
        );
    }
);

export default MentionPicker;