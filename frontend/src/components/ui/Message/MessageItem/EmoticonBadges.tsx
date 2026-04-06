"use client";

import { useRef, useState } from "react";
import { MdOutlineAddReaction } from "react-icons/md";
import { emoticonByNumericCode, emoticonImagePath } from "@/temp/emoticonCatalog";
import EmoticonSelector from "@/components/ui/Emoticon/EmoticonSelector";

type GroupedEmoticon = { code: number; count: number; users: number[]; names: string[] };

type Props = {
    groupedEmoticons: GroupedEmoticon[];
    messageId: number;
    onReactionClick: (code: number) => void;
};

export function EmoticonBadges({ groupedEmoticons, messageId, onReactionClick }: Props) {
    const [selectorOpen, setSelectorOpen] = useState(false);
    const selectorRef = useRef<HTMLDivElement>(null);
    const addBtnRef = useRef<HTMLButtonElement>(null);

    const getCodeIcon = (code: number) => {
        if (code === 201) return "/images/MessageActionToolbar/check.png";
        if (code === 202) return "/images/MessageActionToolbar/eyes.png";
        if (code === 203) return "/images/MessageActionToolbar/reaction.png";
        const entry = emoticonByNumericCode(code);
        return entry ? emoticonImagePath(entry) : null;
    };

    return (
        <div className="flex gap-1 flex-wrap mt-1">
            {groupedEmoticons.map((item) => {
                const iconSrc = getCodeIcon(item.code);
                const entry = emoticonByNumericCode(item.code);
                const emojiName = entry ? `:${entry.code}:` : `:reaction_${item.code}:`;
                const reactorLabel = item.names.length === 0 ? "Someone" : item.names.length === 1 ? item.names[0] : item.names.length === 2 ? `${item.names[0]} and ${item.names[1]}` : `${item.names.slice(0, -1).join(", ")} and ${item.names[item.names.length - 1]}`;
                return (
                    <div key={item.code} className="relative group/reaction">
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none opacity-0 group-hover/reaction:opacity-100 transition-opacity duration-150 delay-200">
                            <div className="bg-[#1d1c1d] text-white rounded-lg px-4 py-3 shadow-xl flex flex-col items-center gap-1.5 min-w-[140px] max-w-[220px]">
                                {iconSrc && <img src={iconSrc} alt={emojiName} className="w-12 h-12 rounded-md object-contain bg-white p-1" />}
                                <p className="text-[13px] text-center leading-snug"><span className="font-semibold">{reactorLabel}</span>{" reacted with "}<span className="font-semibold">{emojiName}</span></p>
                            </div>
                            <div className="w-2.5 h-2.5 bg-[#1d1c1d] rotate-45 mx-auto -mt-1.5" />
                        </div>
                        <button onClick={() => onReactionClick(item.code)} className="flex justify-center items-center gap-1 px-2 h-6 border border-[var(--background)] bg-[var(--dark-background)] hover:bg-[var(--background)] rounded-[20px] cursor-pointer">
                            {iconSrc ? <img className="w-4 h-4 inline-block" src={iconSrc} alt="" /> : <span className="w-4 h-4 inline-block">🙂</span>}
                            <span className="text-[#1264A3] text-[12px]">{item.count}</span>
                        </button>
                    </div>
                );
            })}
            {groupedEmoticons.length > 0 && (
                <div className="relative">
                    <button ref={addBtnRef} onClick={() => setSelectorOpen((v) => !v)} className="group flex justify-center items-center w-8 h-6 bg-[#d8d7d8] hover:bg-[#c4c3c4] rounded-[20px] transition cursor-pointer">
                        <MdOutlineAddReaction size={16} className="text-gray-500 group-hover:text-yellow-500 transition" />
                    </button>
                    {selectorOpen && (
                        <div ref={selectorRef} className="absolute bottom-full left-0 mb-2 z-[200]">
                            <EmoticonSelector messageId={messageId} onSelected={() => setSelectorOpen(false)} />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
