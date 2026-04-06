"use client";

import { Tooltip } from "@/components/ui/Tooltip";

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

export function FormattingToolbar({ isEditorFocused }: { isEditorFocused: boolean }) {
    return (
        <div className="flex items-center gap-3 px-3 bg-[#F8F8F8] rounded-t-lg pt-2 pb-1 transition-all duration-200">
            {topToolbar.map((item, i) => {
                if (item === "divider") return <span key={i} className="text-gray-300 text-xl select-none">|</span>;
                return (
                    <Tooltip key={i} text={item.alt}>
                        <button className="w-4.5 h-4.5 flex items-center justify-center hover:opacity-70 shrink-0">
                            <img src={item.icon} alt={item.alt} className={`w-full h-full cursor-pointer object-contain transition-all duration-200 ${isEditorFocused ? "opacity-70 brightness-75" : "opacity-30 hover:opacity-90"}`} />
                        </button>
                    </Tooltip>
                );
            })}
        </div>
    );
}
