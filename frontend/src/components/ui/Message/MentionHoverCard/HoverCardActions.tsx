"use client";

interface Props {
    isHoverMention: Boolean;
    onMessage: () => void;
}

export function HoverCardActions({ isHoverMention, onMessage }: Props) {
    if (isHoverMention) {
        return (
            <div className="flex items-center gap-2 px-4 pb-4">
                <button
                    onClick={onMessage}
                    className="flex items-center w-full justify-center gap-1.5 px-3 py-1.5 border border-gray-400 rounded-lg text-[13px] h-7 font-semibold text-[#1d1c1d] hover:bg-gray-100 transition cursor-pointer"
                >
                    Set a status
                </button>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-2 px-4 pb-4">
            <div className="flex justify-center gap-2">
                <button
                    onClick={onMessage}
                    className="flex items-center gap-1.5 px-3 h-7 py-1.5 border border-gray-400 rounded-lg text-[13px] font-semibold text-[#1d1c1d] hover:bg-gray-100 transition cursor-pointer"
                >
                    <span><img src="/images/profilePanel/message.svg" alt="" className="w-5 h-5" /></span>
                    Message
                </button>
                <button className="flex items-center gap-1.5 px-3 h-7 py-1.5 border border-gray-400 rounded-lg text-[13px] font-semibold text-[#1d1c1d] hover:bg-gray-100 transition cursor-pointer">
                    <span><img src="/images/profilePanel/resiba.svg" alt="" className="w-5 h-5" /></span>
                    Huddle <span className="text-[10px] text-gray-400">▾</span>
                </button>
                <button className="flex items-center gap-1.5 px-3 h-7 py-1.5 border border-gray-400 rounded-lg text-[13px] font-semibold text-[#1d1c1d] hover:bg-gray-100 transition cursor-pointer">
                    <span><img src="/images/profilePanel/plusUser.svg" alt="" className="w-5 h-5" /></span>
                    VIP
                </button>
            </div>
        </div>
    );
}
