"use client";

import Image from "next/image";

type Key = "channels" | "dms";

interface Props {
    sectionKey: Key;
    isHovered: boolean;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onPlusClick: () => void;
}

export function SectionHeader({ sectionKey, isHovered, onMouseEnter, onMouseLeave, onPlusClick }: Props) {
    return (
        <div
            className="v-center justify-between h-7 item-hover px-1 cursor-pointer"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <div className="v-center flex-1">
                <Image
                    width={8} height={8}
                    className="fa-size mr-2"
                    onClick={onPlusClick}
                    src={isHovered ? "/faCollapse.svg" : sectionKey === "channels" ? "/faChannels.svg" : "/faDirectMsgs.svg"}
                    alt={sectionKey}
                />
                <span>{sectionKey === "channels" ? "Channels" : "Direct messages"}</span>
            </div>
            {isHovered && (
                <div className="v-center gap-2">
                    <button className="channel-action">
                        <Image width={16} height={16} className="fa-size" src="/faPlus.svg" alt="add" onClick={onPlusClick} />
                    </button>
                    <div className="channel-action">
                        <Image width={16} height={16} className="fa-size rotate-90" src="/icons/threedots.svg" alt="more" />
                    </div>
                </div>
            )}
        </div>
    );
}
