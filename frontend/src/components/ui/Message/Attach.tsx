"use client";

// Attach menu — triggered by the "+" button in the message input toolbar

import { useEffect, useRef, useState } from "react";
import {
    LuLayoutDashboard,
    LuList,
    LuClock,
    LuType,
    LuPlay,
    LuUpload,
} from "react-icons/lu";

export type AttachMenuItem = {
    icon: React.ReactNode;
    label: string;
    shortcut?: string;
    hasSubmenu?: boolean;
    onClick?: () => void;
};

type AttachProps = {
    onUpload?: (file: File) => void;
};

export default function Attach({ onUpload }: AttachProps) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Close on outside click
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file && onUpload) {
            onUpload(file);
        }
        // Reset so the same file can be re-selected
        e.target.value = "";
        setOpen(false);
    }

    const menuItems: AttachMenuItem[] = [
        { icon: <img src="/images/MessageInput/canvas.svg" alt="" className="w-4 h-4" />, label: "Canvas" },
        { icon: <img src="/images/MessageInput/list.svg" alt="" className="w-4 h-4" />, label: "List" },
        { icon: <LuClock size={16} />, label: "Recent file", hasSubmenu: true },
        { icon: <LuType size={16} />, label: "Text snippet", shortcut: "Ctrl+Shift+Enter" },
        { icon: <img src="/images/MessageInput/workflow.svg" alt="" className="w-4 h-4" />, label: "Workflow" },
        {
            icon: <LuUpload size={16} />,
            label: "Upload from your computer",
            onClick: () => fileInputRef.current?.click(),
        },
    ];

    return (
        <div ref={ref} className="relative">
            {/* Hidden file input */}
            <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={handleFileChange}
            />

            <button
                onClick={() => setOpen((prev) => !prev)}
                className={`flex items-center justify-center w-7 h-7 rounded-full text-2xl cursor-pointer font-normal transition-colors bg-gray-100 text-gray-400
    ${open
                        ? "bg-gray-400 text-gray-400"
                        : "text-gray-400 hover:bg-gray-200 hover:text-gray-400"
                    }`}
                aria-label="Attach"
                aria-expanded={open}
                aria-haspopup="menu"
            >
                <img
                    src="/images/MessageInput/plus.svg"
                    alt=""
                    className={`w-4.5 transition-transform opacity-80 hover:opacity-90 duration-200 ${open ? "rotate-315" : "rotate-0"
                        }`}
                />
            </button>

            {/* Dropdown */}
            {open && (
                <div
                    role="menu"
                    className="absolute bottom-full left-0 mb-2 w-90 py-2 bg-white rounded-lg shadow-xl border border-gray-200 z-50"
                >
                    {menuItems.map((item, i) => (
                        <button
                            key={i}
                            role="menuitem"
                            onClick={() => {
                                if (item.onClick) {
                                    item.onClick();
                                } else {
                                    setOpen(false);
                                }
                            }}
                            className="group w-full flex items-center gap-3 px-4 py-1 text-sm text-[#1d1c1d] hover:bg-[#0C5D9B] cursor-pointer transition-colors"
                        >
                            <span className="text-[#1b191b] group-hover:invert">
                                {item.icon}
                            </span>

                            <span className="flex-1 text-left text-gray-800 text-[15px] group-hover:text-white">
                                {item.label}
                            </span>

                            {item.shortcut && (
                                <span className="text-xs text-[#616061] group-hover:text-white">
                                    {item.shortcut}
                                </span>
                            )}

                            {item.hasSubmenu && (
                                <span className="text-[#616061]  group-hover:text-white">
                                    ›
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
