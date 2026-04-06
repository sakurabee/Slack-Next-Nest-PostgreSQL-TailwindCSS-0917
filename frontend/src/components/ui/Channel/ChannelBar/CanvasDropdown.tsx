"use client";

export function CanvasDropdown({ onClose }: { onClose: () => void }) {
    const items = [
        { icon: "/images/channel/New_blank_canvas.svg", label: "New blank canvas" },
        { icon: "/images/channel/Add_existing_canvas.svg", label: "Add existing canvas" },
        { icon: "/images/channel/Start_with_a_template.svg", label: "Start with a template" },
    ];
    return (
        <div className="absolute top-full left-0 w-[350px] py-3 rounded-[7px] bg-background shadow-xl border border-gray-200 z-50 text-sm text-foreground">
            {items.map((item) => (
                <button key={item.label} onClick={onClose} className="w-full group flex items-center gap-3 px-[20px] py-[3px] hover:bg-[#1264a3] hover:text-white transition-colors cursor-pointer text-left">
                    <img src={item.icon} alt={item.label} className="w-[18px] h-[18px] group-hover:brightness-0 group-hover:invert" />
                    <span>{item.label}</span>
                </button>
            ))}
        </div>
    );
}
