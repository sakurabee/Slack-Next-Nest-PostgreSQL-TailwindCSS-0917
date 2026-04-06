"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";

interface Props {
    email: string;
    onRemove: (email: string) => void;
}

export function EmailTag({ email, onRemove }: Props) {
    return (
        <div className="flex items-center gap-[6px] px-[8px] h-[24px] rounded-[6px] bg-[#2ea1f8] text-white text-[12px]">
            <svg viewBox="0 0 24 24" className="w-[13px] h-[13px]" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2L11 13" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" />
            </svg>
            <span className="text-[#ffff]">{email}</span>
            <button
                onClick={() => onRemove(email)}
                className="ml-[2px] flex items-center justify-center w-[16px] h-[16px] hover:text-white transition leading-none border-none"
                style={{ background: "none" }}
            >
                <FontAwesomeIcon icon={faClose} style={{ color: "white", background: "none", border: "none" }} />
            </button>
        </div>
    );
}
