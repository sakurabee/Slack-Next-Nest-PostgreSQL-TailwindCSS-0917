"use client";

import { MentionUser } from "@/components/ui/Message/MentionPicker";

interface Props {
    creator: string;
    avatarSrc: string;
    time: string;
    liveStatus: string | undefined;
    isOwnMessage: boolean;
    displaySender: MentionUser | null | undefined;
    closeTimerRef: React.MutableRefObject<ReturnType<typeof setTimeout> | null>;
    onOpenProfile: () => void;
    setIsHoverMention: (v: boolean) => void;
    setHoveredMention: (v: { user: MentionUser; rect: DOMRect } | null) => void;
}

function statusDotClass(status?: string) {
    switch (status) {
        case "away": return "bg-amber-400";
        case "busy": return "bg-red-500";
        case "offline": return "bg-gray-500";
        default: return "bg-emerald-500";
    }
}

export function SenderHeader({
    creator, avatarSrc, time, liveStatus, isOwnMessage, displaySender,
    closeTimerRef, onOpenProfile, setIsHoverMention, setHoveredMention,
}: Props) {
    const handleEnter = (isSelf: boolean) => (e: React.MouseEvent<HTMLElement>) => {
        setIsHoverMention(isSelf);
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        if (displaySender) setHoveredMention({ user: displaySender, rect: (e.currentTarget as HTMLElement).getBoundingClientRect() });
    };
    const handleLeave = () => { closeTimerRef.current = setTimeout(() => setHoveredMention(null), 120); };

    return (
        <div className="mr-2 mt-0 relative shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={avatarSrc} width={36} height={36} alt=""
                onClick={onOpenProfile}
                onMouseEnter={handleEnter(isOwnMessage)}
                onMouseLeave={handleLeave}
                className="w-9 h-9 rounded object-cover flex items-center justify-center font-semibold cursor-pointer hover:opacity-80 transition-opacity"
            />
            <span className={`absolute -right-1 top-7.5 w-3 h-3 rounded-full border-2 border-white ${statusDotClass(liveStatus)}`} title={liveStatus ?? "online"} />
        </div>
    );
}

interface NameRowProps {
    creator: string;
    time: string;
    displaySender: MentionUser | null | undefined;
    closeTimerRef: React.MutableRefObject<ReturnType<typeof setTimeout> | null>;
    isOwnMessage: boolean;
    onOpenProfile: () => void;
    setIsHoverMention: (v: boolean) => void;
    setHoveredMention: (v: { user: MentionUser; rect: DOMRect } | null) => void;
}

export function SenderNameRow({ creator, time, displaySender, closeTimerRef,isOwnMessage, onOpenProfile, setIsHoverMention, setHoveredMention }: NameRowProps) {
    const handleEnter = (e: React.MouseEvent<HTMLElement>) => {
        setIsHoverMention(isOwnMessage);
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        if (displaySender) setHoveredMention({ user: displaySender, rect: (e.currentTarget as HTMLElement).getBoundingClientRect() });
    };
    const handleLeave = () => { closeTimerRef.current = setTimeout(() => setHoveredMention(null), 120); };

    return (
        <div className="flex items-center gap-2">
            <span onClick={onOpenProfile} onMouseEnter={handleEnter} onMouseLeave={handleLeave}
                className="font-bold font-sans text-[17px] text-[var(--foreground)] hover:underline cursor-pointer">
                {creator}
            </span>
            <div className="relative group inline-block">
                <span className="text-xs font-sans text-gray-600 cursor-pointer hover:underline">{time}</span>
                <div className="absolute left-1/2 -translate-x-1/2 -top-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 pointer-events-none z-50">
                    <div className="bg-black text-white text-sm font-sans px-2 py-1 rounded shadow-md whitespace-nowrap">{time}</div>
                    <div className="w-2 h-2 bg-black rotate-45 mx-auto -mt-1"></div>
                </div>
            </div>
        </div>
    );
}
