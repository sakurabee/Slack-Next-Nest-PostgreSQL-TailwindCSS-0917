"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { ChannelMember } from "@/providers/channelProvider";

type Props = {
    allMembers: ChannelMember[]; membersError: boolean;
    selected: ChannelMember[]; onToggle: (m: ChannelMember) => void;
};

export function StepInvite({ allMembers, membersError, selected, onToggle }: Props) {
    const [query, setQuery] = useState("");
    const filtered = allMembers.filter((m) => {
        const q = query.toLowerCase();
        return m.name?.toLowerCase().includes(q) || m.display_name?.toLowerCase().includes(q) || m.email?.toLowerCase().includes(q);
    });

    return (
        <div>
            {membersError && <p className="text-sm text-red-500 mb-2">Failed to load members.</p>}
            <div className="flex flex-wrap gap-1 mb-2 min-h-[28px]">
                {selected.map((m) => (
                    <span key={m.id} className="flex items-center gap-1 bg-blue-100 font-sans text-blue-800 text-[13px] px-2 py-0.5 rounded-full">
                        {m.display_name || m.name}
                        <button onClick={() => onToggle(m)}><X className="w-3 h-3 cursor-pointer" /></button>
                    </span>
                ))}
            </div>
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or email" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/50 mb-2" />
            <div className="max-h-[160px] overflow-y-auto font-sans border border-gray-400 rounded-lg divide-y">
                {filtered.length === 0 ? <p className="text-xs text-gray-300 p-3">No results.</p>
                    : filtered.map((m) => {
                        const isSelected = selected.some((s) => s.id === m.id);
                        return (
                            <div key={m.id} className={`flex items-center gap-2 px-3 py-2 cursor-pointer border-b-gray-300 hover:bg-gray-50 text-sm ${isSelected ? "bg-blue-50" : ""}`} onClick={() => onToggle(m)}>
                                <span className="flex-1 truncate">{m.display_name || m.name}</span>
                                <span className="text-gray-500 text-xs truncate">{m.email}</span>
                                {isSelected && <span className="text-blue-600 text-xs font-medium">✓</span>}
                            </div>
                        );
                    })}
            </div>
        </div>
    );
}
