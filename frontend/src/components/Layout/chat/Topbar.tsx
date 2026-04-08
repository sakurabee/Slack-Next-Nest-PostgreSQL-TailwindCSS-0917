"use client";

// @author:Ra IlGwon

import { ArrowLeft, ArrowRight, Clock, HelpCircle } from "lucide-react";
import Image from "next/image";
import { TooltipBottom } from "../../ui/TooltipBottom";
import { useState, useRef, useEffect, useCallback } from "react";
import { api } from "@/services/api";
import { useChannel } from "@/hooks/useChannel";
import { useRouter } from "next/navigation";
import { chatPath } from "@/lib/channelSlug";
import { SearchBar } from "./Topbar/SearchBar";
import { SearchResult } from "./Topbar/SearchDropdown";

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
        } catch { setResults([]); }
        finally { setLoading(false); }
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

                    <SearchBar
                        query={query}
                        results={results}
                        loading={loading}
                        open={open}
                        onChange={handleChange}
                        onFocus={() => { if (query) setOpen(true); }}
                        onClear={() => { setQuery(""); setResults([]); setOpen(false); inputRef.current?.focus(); }}
                        onResultClick={handleResultClick}
                        inputRef={inputRef}
                        dropdownRef={dropdownRef}
                    />

                    <div className="p-[2px] border-[.5px] border-white/50 rounded-lg">
                        <div className="relative rounded-md w-5 h-5 flex overflow-hidden cursor-pointer" suppressHydrationWarning>
                            <Image src="/images/Topbar/slackbot.png" alt="slackbot" width={20} height={20} unoptimized
                                className="absolute w-auto h-full max-w-none top-0 left-0 transition-transform duration-[.02s] hover:translate-x-[-100px]"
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
