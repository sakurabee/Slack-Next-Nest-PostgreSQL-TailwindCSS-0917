"use client";

type Props = {
    src: string; label: string; isActive?: boolean; isBookmarkActive?: boolean;
    hovered: boolean; onHover: (v: boolean) => void;
    onClick: (e: React.MouseEvent) => void;
    btnRef: (el: HTMLButtonElement | null) => void;
};

export function ToolbarButton({ src, label, isActive, isBookmarkActive, hovered, onHover, onClick, btnRef }: Props) {
    return (
        <div className="relative flex flex-col items-center" onMouseEnter={() => onHover(true)} onMouseLeave={() => onHover(false)}>
            {hovered && (
                <div className="absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 pointer-events-none z-[999]">
                    <div className="bg-[#1d1c1d] text-white text-[11px] font-medium px-2 py-1 rounded shadow-md whitespace-nowrap">{label}</div>
                    <div className="w-2 h-2 bg-[#1d1c1d] rotate-45 mx-auto -mt-1" />
                </div>
            )}
            <button
                ref={btnRef} aria-label={label}
                onFocus={() => onHover(true)} onBlur={() => onHover(false)}
                onClick={onClick} onMouseDown={(e) => e.stopPropagation()}
                className={`w-8 h-8 flex items-center justify-center rounded-lg outline-none cursor-pointer transition-colors ${isBookmarkActive ? "bg-[#f0f7ff]" : "hover:bg-[#f3f3f3] focus:bg-[#f3f3f3]"}`}
            >
                <img src={src} alt="" className={`w-4 h-4 transition-transform duration-150 ${hovered ? "scale-[1.2] rotate-[4deg]" : ""} ${isBookmarkActive ? "brightness-0 saturate-100 [filter:invert(27%)_sepia(98%)_saturate(1500%)_hue-rotate(200deg)_brightness(95%)_contrast(95%)]" : ""}`} />
            </button>
        </div>
    );
}
