"use client";

import { useState } from "react";
import Attach from "../Attach";
import { Tooltip } from "@/components/ui/Tooltip";
import EmoticonSelector from "@/components/ui/Emoticon/EmoticonSelector";

type Props = {
    canSend: boolean;
    onSend: () => void;
    onToggleToolbar: () => void;
    onEmojiInsert: (shortcode: string) => void;
    onMentionOpen: () => void;
    onFileAttach: (f: File) => void;
    saveSelection: () => void;
};

export function BottomActionBar({ canSend, onSend, onToggleToolbar, onEmojiInsert, onMentionOpen, onFileAttach, saveSelection }: Props) {
    const [emojiOpen, setEmojiOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div className="relative flex items-center justify-between px-3 pb-2">
            {emojiOpen && (
                <div className="absolute bottom-full left-0 mb-2 z-50">
                    <EmoticonSelector onInsert={(s) => { onEmojiInsert(s); setEmojiOpen(false); }} onSelected={() => setEmojiOpen(false)} />
                </div>
            )}
            <div className="flex items-center gap-1">
                <Attach onUpload={onFileAttach} />
                <Tooltip text="Text formatting">
                    <button onClick={onToggleToolbar} className="flex items-center justify-center w-7 h-7 rounded hover:bg-gray-100 text-gray-500 cursor-pointer">
                        <img src="/images/MessageInput/Aa.svg" alt="" className="w-4.5 h-4.5 border-b border-black opacity-80" />
                    </button>
                </Tooltip>
                <Tooltip text="Emoji">
                    <button onMouseDown={(e) => { e.preventDefault(); saveSelection(); setEmojiOpen((o) => !o); }} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} className={`flex items-center justify-center w-7 h-7 cursor-pointer rounded transition-colors ${emojiOpen ? "bg-gray-200 text-gray-700" : "text-gray-500 hover:bg-gray-100"}`}>
                        <img src={isHovered ? "/images/MessageInput/smile1.svg" : "/images/MessageInput/smile.svg"} alt="" className={`w-4.5 transition-transform opacity-80 hover:opacity-90 duration-50 ${isHovered ? "rotate-35 bg-amber-400 rounded-[50%]" : "rotate-0"}`} />
                    </button>
                </Tooltip>
                <Tooltip text="Mention someone">
                    <button onMouseDown={(e) => { e.preventDefault(); saveSelection(); onMentionOpen(); }} className="flex items-center justify-center w-7 h-7 rounded cursor-pointer hover:bg-gray-100 text-gray-500">
                        <img src="/images/MessageInput/LuAtSign.svg" alt="" className="w-4.5 h-4.5 opacity-80" />
                    </button>
                </Tooltip>
                <span className="text-gray-300 mx-1 text-xl select-none">|</span>
                <Tooltip text="Video clip"><button className="flex items-center justify-center w-7 h-7 rounded cursor-pointer hover:bg-gray-100 text-gray-500"><img src="/images/MessageInput/LuVideo.svg" alt="" className="w-4.5 h-4.5 opacity-80" /></button></Tooltip>
                <Tooltip text="Voice message"><button className="flex items-center justify-center w-7 h-7 rounded cursor-pointer hover:bg-gray-100 text-gray-500"><img src="/images/MessageInput/LuMic.svg" alt="" className="w-4.5 h-4.5 opacity-80" /></button></Tooltip>
                <span className="text-gray-300 mx-1 text-xl select-none">|</span>
                <Tooltip text="Shortcuts"><button className="flex items-center justify-center w-7 h-7 rounded cursor-pointer hover:bg-gray-100 text-gray-500"><img src="/images/MessageInput/LuSlash.svg" alt="" className="w-4.5 h-4.5 opacity-80" /></button></Tooltip>
            </div>
            <div className="flex items-center">
                <Tooltip text="Send message">
                    <button onMouseDown={(e) => { e.preventDefault(); onSend(); }} disabled={!canSend} className={`flex items-center justify-center w-8 rounded-l-md transition-colors ${canSend ? "bg-[#007a5a] hover:bg-[#148567] h-7 text-white cursor-pointer" : "border-gray-500 border-r opacity-30 text-gray-400 cursor-not-allowed"}`}>
                        <img src="/images/MessageInput/Lusend.svg" alt="" className={`w-4 h-4 ${canSend ? "invert" : ""}`} />
                    </button>
                </Tooltip>
                <Tooltip text="Schedule send">
                    <button disabled={!canSend} className={`flex items-center justify-center w-6 rounded-r-md border-l border-white/30 transition-colors ${canSend ? "bg-[#007a5a] hover:bg-[#148567] h-7 text-white cursor-pointer" : "opacity-30 cursor-not-allowed"}`}>
                        <img src="/images/MessageInput/downdirection.svg" alt="" className={`w-4.5 h-4.5 ${canSend ? "invert" : ""}`} />
                    </button>
                </Tooltip>
            </div>
        </div>
    );
}
