"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { SearchDropdown, SearchResult } from "./SearchDropdown";

interface Props {
    query: string;
    results: SearchResult[];
    loading: boolean;
    open: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onFocus: () => void;
    onClear: () => void;
    onResultClick: (r: SearchResult) => void;
    inputRef: React.RefObject<HTMLInputElement | null>;
    dropdownRef: React.RefObject<HTMLDivElement | null>;
}

export function SearchBar({ query, results, loading, open, onChange, onFocus, onClear, onResultClick, inputRef, dropdownRef }: Props) {
    return (
        <div className="relative flex-1 mx-4 w-full max-w-[620px]">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                className="absolute w-5 h-4 top-1.5 left-2.5 text-gray-200 pointer-events-none z-10">
                <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
            </svg>
            <input
                ref={inputRef}
                value={query}
                onChange={onChange}
                onFocus={onFocus}
                className="w-full bg-[#5a2a5a] h-[28px] max-w-[605px] placeholder-gray-300 text-gray-200 text-sm rounded-md pl-10 pr-8 py-2 transition duration-300 ease focus:outline-none focus:bg-white focus:text-[#1d1c1d] focus:placeholder-gray-400 shadow-sm"
                placeholder='Try asking "Where is the message about __?"'
            />
            {query && (
                <button
                    onClick={onClear}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                    <X size={14} />
                </button>
            )}
            {open && query.trim() && (
                <SearchDropdown
                    query={query}
                    results={results}
                    loading={loading}
                    dropdownRef={dropdownRef}
                    onResultClick={onResultClick}
                />
            )}
        </div>
    );
}
