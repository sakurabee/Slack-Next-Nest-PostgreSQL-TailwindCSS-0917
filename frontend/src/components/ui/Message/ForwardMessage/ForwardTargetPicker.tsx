"use client";

import { X } from "lucide-react";
import { resolveMediaUrl } from "@/lib/utils";
import type { Channel, ChannelMember } from "@/providers/channelProvider";

type ForwardTarget = { kind: "channel"; channel: Channel } | { kind: "peer"; peer: ChannelMember };

interface Props {
    search: string;
    selected: ForwardTarget | null;
    filtered: (Channel | ChannelMember)[];
    showDropdown: boolean;
    hasError: boolean;
    searchRef: React.RefObject<HTMLInputElement | null>;
    onSearchChange: (v: string) => void;
    onFocus: () => void;
    onSelect: (target: ForwardTarget) => void;
    onClear: () => void;
}

export function ForwardTargetPicker({ search, selected, filtered, showDropdown, hasError, searchRef, onSearchChange, onFocus, onSelect, onClear }: Props) {
    const selectedLabel = selected ? (selected.kind === "channel" ? selected.channel.displayName : selected.peer.display_name ?? selected.peer.name) : null;
    const selectedAvatar = selected?.kind === "peer" ? resolveMediaUrl(selected.peer.avatar ?? undefined) ?? "/sidebar/init-avatar.png" : null;

    return (
        <div className="relative" data-picker>
            <div className={`flex items-center gap-2 border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#1264a3] transition ${hasError ? "border-red-400" : "border-gray-300"}`}>
                {selected && (
                    <span className="flex items-center gap-1.5 bg-[#e8f0fe] text-[#1264a3] text-sm font-medium px-2 py-0.5 rounded-full shrink-0">
                        {selectedAvatar && <img src={selectedAvatar} alt="" className="w-4 h-4 rounded-full object-cover" />}
                        {selectedLabel}
                        <button type="button" onClick={onClear} className="ml-1 text-[#1264a3] hover:text-blue-800"><X className="w-3 h-3" /></button>
                    </span>
                )}
                <input ref={searchRef} type="text" placeholder={selected ? "" : "Add by name or channel"} value={search}
                    onChange={(e) => onSearchChange(e.target.value)} onFocus={onFocus}
                    className="flex-1 text-sm outline-none bg-transparent text-gray-800 placeholder-gray-400 min-w-0" />
            </div>
            {showDropdown && !selected && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-[100] max-h-52 overflow-y-auto">
                    {filtered.length === 0 ? <p className="px-3 py-3 text-sm text-gray-400">No results</p> : (
                        <>
                            {filtered.filter((f): f is Channel => "isDM" in f && !(f as Channel).isDM).map((ch) => (
                                <button key={`ch-${ch.id}`} type="button" onClick={() => onSelect({ kind: "channel", channel: ch })} className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-sm text-gray-800">
                                    <span className="text-gray-500 font-medium">#</span>{ch.displayName}
                                </button>
                            ))}
                            {filtered.filter((f): f is ChannelMember => "email" in f).map((peer) => (
                                <button key={`peer-${peer.id}`} type="button" onClick={() => onSelect({ kind: "peer", peer })} className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-sm text-gray-800">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={resolveMediaUrl(peer.avatar ?? undefined) ?? "/sidebar/init-avatar.png"} alt="" className="w-5 h-5 rounded-full object-cover" />
                                    <span>{peer.display_name ?? peer.name}</span>
                                    <span className="text-gray-400 text-xs ml-auto truncate max-w-[140px]">{peer.email}</span>
                                </button>
                            ))}
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
