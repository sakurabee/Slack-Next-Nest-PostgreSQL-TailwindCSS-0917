"use client";

import { useEffect, useRef, useImperativeHandle, forwardRef } from "react";
import { SpecialMentionItem, UserMentionItem, SPECIAL } from "./MentionPicker/MentionItems";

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
    itemCount: () => number;
    selectAt: (index: number) => void;
};

const MentionPicker = forwardRef<MentionPickerHandle, MentionPickerProps>(
    function MentionPicker({ query, users, onSelect, onClose, activeIndex }, ref) {
        const containerRef = useRef<HTMLDivElement>(null);
        const q = query.toLowerCase();

        const filteredSpecial = SPECIAL.filter((s) => s.tag.includes(q) || q === "");
        const filteredUsers = users.filter((u) => {
            const name = (u.display_name ?? u.name ?? "").toLowerCase();
            return name.includes(q) || q === "";
        });

        const allItems: string[] = [
            ...filteredSpecial.map((s) => s.tag),
            ...filteredUsers.map((u) => `@${(u.display_name ?? u.name ?? "").replace(/\s+/g, "")}`),
        ];

        useImperativeHandle(ref, () => ({
            itemCount: () => allItems.length,
            selectAt: (index: number) => { const tag = allItems[index]; if (tag) onSelect(tag); },
        }));

        useEffect(() => {
            if (!containerRef.current) return;
            const active = containerRef.current.querySelector<HTMLElement>("[data-active='true']");
            active?.scrollIntoView({ block: "nearest" });
        }, [activeIndex]);

        useEffect(() => {
            function handler(e: MouseEvent) {
                if (containerRef.current && !containerRef.current.contains(e.target as Node)) onClose();
            }
            document.addEventListener("mousedown", handler);
            return () => document.removeEventListener("mousedown", handler);
        }, [onClose]);

        if (filteredSpecial.length === 0 && filteredUsers.length === 0) return null;

        let itemIdx = 0;

        return (
            <div ref={containerRef} className="absolute bottom-full left-0 mb-1 w-130 bg-gray-100 border pt-2 border-gray-200 rounded-lg shadow-lg z-50 flex flex-col" style={{ maxHeight: "320px" }}>
                <div className="overflow-y-auto flex-1" style={{ maxHeight: "calc(320px - 52px)" }}>
                    {filteredSpecial.map((s) => {
                        const idx = itemIdx++;
                        return <SpecialMentionItem key={s.tag} item={s} isActive={idx === activeIndex} onSelect={onSelect} />;
                    })}
                    {filteredUsers.map((u) => {
                        const idx = itemIdx++;
                        return <UserMentionItem key={u.id} user={u} isActive={idx === activeIndex} onSelect={onSelect} />;
                    })}
                </div>
                <div className="px-3 py-2 mt-1 bg-gray-200 rounded-b-lg flex-shrink-0 sticky bottom-0">
                    <div className="flex items-center gap-3 text-[11px] text-gray-600">
                        <span className="flex items-center"><kbd className="px-1.5 py-0.5">↑</kbd><kbd className="px-1.5 py-0.5">↓</kbd><span>to navigate</span></span>
                        <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5">↻</kbd><span>to select</span></span>
                        <span><kbd className="px-1.5 py-0.5 font-bold">esc</kbd><span>to dismiss</span></span>
                    </div>
                </div>
            </div>
        );
    }
);

export default MentionPicker;
