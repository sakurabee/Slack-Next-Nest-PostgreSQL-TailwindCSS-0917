"use client";

import Image from "next/image";
import { emoticonImagePath, type EmoticonEntry } from "@/temp/emoticonCatalog";

function stringToColor(str: string) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
    return `hsl(${hash % 360}, 70%, 85%)`;
}

interface Props {
    emoticons: EmoticonEntry[];
    hovered: EmoticonEntry | null;
    onHover: (e: EmoticonEntry | null) => void;
    onPick: (e: EmoticonEntry) => void;
}

export function EmoticonGrid({ emoticons, hovered, onHover, onPick }: Props) {
    return (
        <div className="grid h-83 max-h-[320px] grid-cols-9 gap-1 overflow-y-auto pl-5 pr-2.5">
            {emoticons.map((entry) => (
                <button
                    key={`${entry.type}-${entry.code}`}
                    type="button"
                    title={entry.title}
                    onClick={() => onPick(entry)}
                    onMouseEnter={() => onHover(entry)}
                    onMouseLeave={() => onHover(null)}
                    className="flex h-9 w-9 items-center justify-center rounded-md transition-colors duration-200 ease-in-out"
                    style={{ backgroundColor: hovered?.numericCode === entry.numericCode ? stringToColor(entry.code) : "transparent" }}
                >
                    <Image src={emoticonImagePath(entry)} alt={entry.title} width={28} height={28} unoptimized />
                </button>
            ))}
        </div>
    );
}

export function EmoticonFooter({ hovered }: { hovered: EmoticonEntry | null }) {
    return (
        <div className="absolute bottom-0 left-0 flex h-15 w-full items-center justify-between border-t border-gray-200 bg-gray-50 px-3 py-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
                {hovered ? (
                    <>
                        <Image src={emoticonImagePath(hovered)} alt="" width={36} height={36} unoptimized />
                        <span className="capitalize">{hovered.title}</span>
                    </>
                ) : (
                    <span className="ml-1 text-[12px] text-gray-500">Pick a reaction</span>
                )}
            </div>
            <button type="button" className="flex items-center gap-1 pr-3 text-[14.4px] font-semibold text-[#3f3f3fb3]">
                <img src="/Emoticon/face/hand.png" alt="" width={22} height={22} />
                Skin Tone
            </button>
        </div>
    );
}
