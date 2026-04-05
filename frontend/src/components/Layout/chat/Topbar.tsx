"use client";

// @author:Ra IlGwon

import { ArrowLeft, ArrowRight, Clock, HelpCircle, X } from "lucide-react";
import Image from 'next/image';
import { TooltipBottom } from "../../ui/TooltipBottom";
import { useState, useRef, useEffect, useCallback } from "react";
import { api } from "@/services/api";
import { useChannel } from "@/hooks/useChannel";
import { useRouter } from "next/navigation";
import { resolveMediaUrl } from "@/lib/utils";
import { chatPath } from "@/lib/channelSlug";

type SearchResult = {
    id: number;
    message_id: number;
    channel_id: number;
    channel_name: string;
    is_dm: boolean;
    content: string;
    sender_name: string;
    sender_avatar: string | null;
    created_at: string;
};

function highlight(text: string, query: string): React.ReactNode {
    if (!query) return text;
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return text;
    return (
        <>
            {text.slice(0, idx)}
            <mark className="bg-yellow-200 text-inherit rounded-sm">{text.slice(idx, idx + query.length)}</mark>
            {text.slice(idx + query.length)}
        </>
    );
}

function formatTime(iso: string) {
    return new Date(iso).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

const Topbar = () => {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const { currentWorkspaceId, channels, setCurrentChannel } = useChannel();
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Close on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (
                dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
                inputRef.current && !inputRef.current.contains(e.target as Node)
            ) setOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const doSearch = useCallback(async (q: string) => {
        if (!q.trim() || !currentWorkspaceId) { setResults([]); setLoading(false); return; }
        setLoading(true);
        try {
            const res = await api.get<{ ok: boolean; results: SearchResult[] }>(
                `/messages/search?q=${encodeURIComponent(q)}&workspace_id=${currentWorkspaceId}`
            );
            setResults(res?.results ?? []);
        } catch {
            setResults([]);
        } finally {
            setLoading(false);
        }
    }, [currentWorkspaceId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setQuery(val);
        setOpen(true);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => doSearch(val), 300);
    };

    const handleResultClick = (r: SearchResult) => {
        setOpen(false);
        setQuery("");
        setCurrentChannel(r.channel_id);
        router.push(`${chatPath(r.channel_id, r.is_dm)}?messageId=${r.message_id}`);
    };

    const currentChannel = channels.find((c) => c.id !== undefined);
    const contextLabel = (() => {
        const ch = channels.find((c) => c.id !== undefined);
        if (!ch) return null;
        return ch.isDM ? ch.displayName : `# ${ch.displayName}`;
    })();

    return (
        <div>
            <div className="w-full bg-[#3f0e40] px-4 py-3 flex items-center h-[40px]">
                <div className="w-full flex items-center justify-center">
                    <div className="flex flex-row-reverse gap-3 text-gray-300 max-w-[350px] w-full">
                        <TooltipBottom text="history">
                            <Clock size={18} className="cursor-pointer opacity-80 hover:opacity-100" />
                        </TooltipBottom>
                        <TooltipBottom text="forward in history">
                            <ArrowRight size={18} className="cursor-pointer opacity-80 hover:opacity-100" />
                        </TooltipBottom>
                        <TooltipBottom text="Back in history">
                            <ArrowLeft size={18} className="cursor-pointer opacity-80 hover:opacity-100" />
                        </TooltipBottom>
                    </div>

                    {/* Search bar */}
                    <div className="relative flex-1 mx-4 w-full max-w-[620px]">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                            className="absolute w-5 h-4 top-1.5 left-2.5 text-gray-200 pointer-events-none z-10">
                            <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
                        </svg>
                        <input
                            ref={inputRef}
                            value={query}
                            onChange={handleChange}
                            onFocus={() => { if (query) setOpen(true); }}
                            className="w-full bg-[#5a2a5a] h-[28px] max-w-[605px] placeholder-gray-300 text-gray-200 text-sm rounded-md pl-10 pr-8 py-2 transition duration-300 ease focus:outline-none focus:bg-white focus:text-[#1d1c1d] focus:placeholder-gray-400 shadow-sm"
                            placeholder='Try asking "Where is the message about __?"'
                        />
                        {query && (
                            <button
                                onClick={() => { setQuery(""); setResults([]); setOpen(false); inputRef.current?.focus(); }}
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                <X size={14} />
                            </button>
                        )}

                        {/* Dropdown */}
                        {open && query.trim() && (
                            <div
                                ref={dropdownRef}
                                className="absolute top-full left-0 mt-1 w-full bg-white rounded-xl shadow-2xl border border-gray-200 z-[9999] overflow-hidden"
                                style={{ minWidth: 480 }}
                            >
                                {/* Header */}
                                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100 bg-gray-50">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-500 shrink-0">
                                        <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
                                    </svg>
                                    <span className="text-[13px] text-gray-600">
                                        Search in <span className="font-semibold text-[#1d1c1d]">all channels</span>
                                    </span>
                                    <span className="ml-auto text-[11px] text-gray-400 border border-gray-300 rounded px-1.5 py-0.5">Enter</span>
                                </div>

                                {/* Results */}
                                <div className="max-h-[400px] overflow-y-auto">
                                    {loading && (
                                        <div className="px-4 py-6 text-center text-sm text-gray-400">Searching…</div>
                                    )}
                                    {!loading && results.length === 0 && (
                                        <div className="px-4 py-6 text-center text-sm text-gray-400">
                                            No results for <strong>"{query}"</strong>
                                        </div>
                                    )}
                                    {!loading && results.map((r) => {
                                        const avatarSrc = resolveMediaUrl(r.sender_avatar) ?? "/sidebar/init-avatar.png";
                                        const channelLabel = r.is_dm ? r.channel_name : `# ${r.channel_name}`;
                                        return (
                                            <div
                                                key={r.id}
                                                onClick={() => handleResultClick(r)}
                                                className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-0"
                                            >
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img src={avatarSrc} alt="" className="w-8 h-8 rounded object-cover shrink-0 mt-0.5" />
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-0.5">
                                                        <span className="text-[13px] font-semibold text-[#1d1c1d]">{r.sender_name}</span>
                                                        <span className="text-[11px] text-gray-400">{formatTime(r.created_at)}</span>
                                                        <span className="ml-auto text-[11px] text-[#611f69] font-medium shrink-0">{channelLabel}</span>
                                                    </div>
                                                    <p className="text-[13px] text-gray-700 truncate">
                                                        {highlight(r.content, query)}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="p-[2px] border-[.5px] border-white/50 rounded-lg">
                        <div className="relative rounded-md w-5 h-5 flex overflow-hidden cursor-pointer" suppressHydrationWarning>
                            <Image
                                src="/images/Topbar/slackbot.png"
                                alt="slackbot"
                                width={20}
                                height={20}
                                unoptimized
                                className="absolute w-auto max-w-none h-5 top-0 left-0 transition-transform duration-[.02s] hover:translate-x-[-100px]"
                                suppressHydrationWarning
                            />
                        </div>
                    </div>
                </div>
                <HelpCircle size={18} className="text-gray-300 cursor-pointer" />
            </div>
        </div>
    );
};

export default Topbar;
