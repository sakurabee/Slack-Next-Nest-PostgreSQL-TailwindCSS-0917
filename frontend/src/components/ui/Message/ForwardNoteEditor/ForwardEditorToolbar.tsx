"use client";

import { Tooltip } from "@/components/ui/Tooltip";
import EmoticonSelector from "@/components/ui/Emoticon/EmoticonSelector";

type ToolbarItem = { icon: string; alt: string } | "divider";

const topToolbar: ToolbarItem[] = [
    { icon: "/images/MessageInput/bold.svg", alt: "Bold" },
    { icon: "/images/MessageInput/italic.svg", alt: "Italic" },
    { icon: "/images/MessageInput/underline.svg", alt: "Underline" },
    { icon: "/images/MessageInput/crossword.svg", alt: "Strike" },
    "divider",
    { icon: "/images/MessageInput/link.svg", alt: "Link" },
    { icon: "/images/MessageInput/orderedlist.svg", alt: "Ordered list" },
    { icon: "/images/MessageInput/bulletedlist.svg", alt: "Bulleted list" },
    "divider",
    { icon: "/images/MessageInput/blockquote.svg", alt: "Quote" },
    { icon: "/images/MessageInput/code.svg", alt: "Code" },
    { icon: "/images/MessageInput/codeblock.svg", alt: "Code block" },
];

interface BottomBarProps {
    emojiOpen: boolean;
    onEmojiToggle: () => void;
    onEmojiInsert: (s: string) => void;
    onEmojiClose: () => void;
    onMentionOpen: () => void;
    saveSelection: () => void;
}

export function ForwardFormattingToolbar() {
    return (
        <div className="flex items-center gap-2 px-3 h-9 bg-gray-50 border-b border-gray-200 rounded-t-lg">
            {topToolbar.map((item, i) => {
                if (item === "divider") return <span key={i} className="text-gray-300 text-lg select-none">|</span>;
                return (
                    <Tooltip key={i} text={item.alt}>
                        <button type="button" className="w-4 h-4 flex items-center justify-center hover:opacity-70 shrink-0">
                            <img src={item.icon} alt={item.alt} className="w-full h-full opacity-40 cursor-pointer hover:opacity-90 object-contain" />
                        </button>
                    </Tooltip>
                );
            })}
        </div>
    );
}

export function ForwardBottomBar({ emojiOpen, onEmojiToggle, onEmojiInsert, onEmojiClose, onMentionOpen, saveSelection }: BottomBarProps) {
    return (
        <div className="relative flex items-center px-3 py-1.5 border-t border-gray-100 bg-white">
            {emojiOpen && (
                <div className="absolute bottom-full left-0 mb-2 z-50">
                    <EmoticonSelector onInsert={onEmojiInsert} onSelected={onEmojiClose} />
                </div>
            )}
            <div className="flex items-center gap-1">
                <Tooltip text="Text formatting">
                    <button type="button" className="flex items-center justify-center w-7 h-7 rounded hover:bg-gray-100 text-gray-500">
                        <img src="/images/MessageInput/Aa.svg" alt="Aa" className="w-4 h-4" />
                    </button>
                </Tooltip>
                <Tooltip text="Emoji">
                    <button type="button"
                        onMouseDown={(e) => { e.preventDefault(); saveSelection(); onEmojiToggle(); }}
                        className={`flex items-center justify-center w-7 h-7 rounded transition-colors ${emojiOpen ? "bg-gray-200" : "hover:bg-gray-100"}`}>
                        <img src="/images/MessageInput/smile.svg" alt="Emoji" className="w-4 h-4" />
                    </button>
                </Tooltip>
                <Tooltip text="Mention someone">
                    <button type="button"
                        onMouseDown={(e) => { e.preventDefault(); saveSelection(); onMentionOpen(); }}
                        className="flex items-center justify-center w-7 h-7 rounded hover:bg-gray-100 text-gray-500">
                        <img src="/images/MessageInput/LuAtSign.svg" alt="@" className="w-4 h-4" />
                    </button>
                </Tooltip>
            </div>
        </div>
    );
}
