"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import ChannelDirectMessage from "@/components/ui/Channel/ChannelDirectMessage";
import MoreActionPannel from "@/components/ui/Menu/MoreActionPannel";
import AdminToolsPanel from "@/components/ui/Admin/AdminToolsPanel";
import { usePanel } from "@/providers/panelProvider";
import type { SidebarPanelKey } from "@/providers/panelProvider";

const menus = [
    ["home", "Home", "/sidebar/home.svg", "/sidebar/click_home.svg"],
    ["dm", "DMs", "/sidebar/dmmessage.svg", "/sidebar/click_dmmessage.svg"],
    ["bell", "Activity", "/sidebar/bell.svg", "/sidebar/click_bell.svg"],
    ["files", "Files", "/sidebar/files.svg", "/sidebar/click_files.svg"],
    ["threedots", "More", "/sidebar/threedots.svg", "/sidebar/threedots.svg"],
] as const;

type MenuKey = (typeof menus)[number][0];

type Props = {
    activeMenu: MenuKey; setActiveMenu: (k: MenuKey) => void;
    isWorkspaceAdmin: boolean;
    onManageMembers: () => void; onEditWorkspace: () => void;
};

export function SidebarNav({ activeMenu, setActiveMenu, isWorkspaceAdmin, onManageMembers, onEditWorkspace }: Props) {
    const { sidebarPanel, openSidebarPanel, closeSidebarPanel } = usePanel();
    const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const adminHideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const showTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const justClickedKey = useRef<MenuKey | null>(null);
    const [hoveredMenu, setHoveredMenu] = useState<MenuKey | null>(null);
    const [showAdmin, setShowAdmin] = useState(false);
    const hoverKeyRef = useRef<MenuKey | null>(null);

    const handleMouseEnter = (key: MenuKey) => {
        if (justClickedKey.current === key) return;
        if (hideTimer.current) clearTimeout(hideTimer.current);
        if (showTimer.current) clearTimeout(showTimer.current);

        showTimer.current = setTimeout(() => {
            setHoveredMenu(key);
        }, 1000)

    };
    const handleMouseLeave = (key?: MenuKey) => {
        if (key && justClickedKey.current === key) {
            justClickedKey.current = null;
        }

        hoverKeyRef.current = null; // 

        if (showTimer.current) clearTimeout(showTimer.current);

        hideTimer.current = setTimeout(() => {
            setHoveredMenu(null);
        }, 100);
    };

    const renderPanel = (key: MenuKey) => {
        if (key === "dm") return <ChannelDirectMessage variant="dm" />;
        if (key === "bell") return <ChannelDirectMessage variant="activity" />;
        if (key === "files") return <ChannelDirectMessage variant="files" />;
        if (key === "threedots") return <MoreActionPannel />;
        return null;
    };

    return (
        <nav className="flex flex-col items-center gap-2 mt-4">
            {menus.map(([key, label, icon, activeIcon]) => {
                const isSidebarPanelActive = (key === "dm" && sidebarPanel === "dm") || (key === "bell" && sidebarPanel === "activity") || (key === "files" && sidebarPanel === "files");
                const isActive = activeMenu === key || isSidebarPanelActive;
                const panel = renderPanel(key);
                return (
                    <div key={key} className="relative text-gray-400 flex flex-col items-center text-white cursor-pointer group"
                        onMouseEnter={() => panel && handleMouseEnter(key)} onMouseLeave={() => handleMouseLeave(key)}
                        onClick={() => {
                            setActiveMenu(key); justClickedKey.current = key; setHoveredMenu(null);
                            if (key === "dm" || key === "bell" || key === "files") {
                                const panelKey = key === "bell" ? "activity" : key as SidebarPanelKey;
                                if (sidebarPanel === panelKey) closeSidebarPanel(); else openSidebarPanel(panelKey);
                            } else closeSidebarPanel();
                        }}>
                        <div className={`w-8.5 h-8.5 p-2 flex items-center justify-center rounded-lg ${isActive ? "bg-[#5e345f]" : "group-hover:bg-[#5e345f]"}`}>
                            <Image src={isActive ? activeIcon : icon} alt={label} width={20} height={20} className="group-hover:size-6.75" />
                        </div>
                        <span className="text-[10px] text-gray-400 mt-1 font-bold">{label}</span>
                        {hoveredMenu === key && panel && (
                            <div className="absolute left-full top-0 ml-2 z-50" onMouseEnter={() => handleMouseEnter(key)} onMouseLeave={() => handleMouseLeave(key)}>{panel}</div>
                        )}
                    </div>
                );
            })}
            {isWorkspaceAdmin && (
                <div className="relative flex flex-col items-center text-white cursor-pointer group" onMouseEnter={() => { if (adminHideTimer.current) clearTimeout(adminHideTimer.current); setShowAdmin(true); }} onMouseLeave={() => { adminHideTimer.current = setTimeout(() => setShowAdmin(false), 150); }}>
                    <div className="border-t border-0.5 w-6.5 py-1 mt-7 border-[#532b54]"></div>
                    <div className="w-10 h-10 p-2 flex items-center justify-center rounded-lg group-hover:bg-[#5e345f]">
                        <Image src="/sidebar/admin.svg" alt="" width={20} height={20} className="group-hover:size-6.75 brightness-0 invert" />
                    </div>
                    <span className="text-xs mt-1 font-bold">Admin</span>
                    {showAdmin && (
                        <div className="absolute mt-[-10px] left-full ml-3 z-50" onMouseEnter={() => { if (adminHideTimer.current) clearTimeout(adminHideTimer.current); setShowAdmin(true); }} onMouseLeave={() => { adminHideTimer.current = setTimeout(() => setShowAdmin(false), 150); }}>
                            <AdminToolsPanel onManageMembers={() => { setShowAdmin(false); onManageMembers(); }} onEditWorkspace={() => { setShowAdmin(false); onEditWorkspace(); }} />
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
}
