"use client";

import Image from "next/image";
import { useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { WorkspaceMenu } from "@/components/Layout/chat/WorkspaceMenu";
import ChannelOptionsMenu from "@/components/ui/Channel/ChannelOptionsMenu";
import { useWorkspaceName } from "./useWorkspaceName";
import { TooltipBottom } from "@/components/ui/TooltipBottom";

function useClickOutside(ref: React.RefObject<HTMLElement | null>, onClose: () => void) {
    const { useEffect } = require("react");
    useEffect(() => {
        const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onClose(); };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [ref, onClose]);
}

export function SidebarTopbar() {
    const workspaceName = useWorkspaceName();
    const [showWorkspace, setShowWorkspace] = useState(false);
    const [showChannelOptions, setShowChannelOptions] = useState(false);
    const [workspacePos, setWorkspacePos] = useState({ top: 0, left: 0 });
    const [channelOptionsPos, setChannelOptionsPos] = useState({ top: 0, left: 0 });
    const workspaceBtnRef = useRef<HTMLButtonElement>(null);
    const cogBtnRef = useRef<HTMLButtonElement>(null);
    const workspaceMenuRef = useRef<HTMLDivElement>(null);
    const channelOptionsMenuRef = useRef<HTMLDivElement>(null);

    useClickOutside(workspaceMenuRef, useCallback(() => setShowWorkspace(false), []));
    useClickOutside(channelOptionsMenuRef, useCallback(() => setShowChannelOptions(false), []));

    const openWorkspace = () => {
        if (workspaceBtnRef.current) { const r = workspaceBtnRef.current.getBoundingClientRect(); setWorkspacePos({ top: r.bottom + 4, left: r.left }); }
        setShowWorkspace((v) => !v);
        setShowChannelOptions(false);
    };

    const openChannelOptions = () => {
        if (cogBtnRef.current) { const r = cogBtnRef.current.getBoundingClientRect(); setChannelOptionsPos({ top: r.bottom + 4, left: r.left }); }
        setShowChannelOptions((v) => !v);
        setShowWorkspace(false);
    };

    return (
        <section className="flex justify-between px-2 py-2 relative">
            <div className="relative">
                <button ref={workspaceBtnRef} className="v-center w-fit max-w-full px-2  hover:bg-[#5e3660] hover:rounded-md hover:text-gray-300 cursor-pointer" onClick={openWorkspace}>
                    <span className="text-lg text-ellipsis overflow-hidden mr-1 w-auto text-[18px] text-background [text-shadow:0_0_1px_#ffffff]">{workspaceName}</span>
                    <Image width={8} height={8} className="w-8 h-8" src="/faAngleDown.svg" alt="Down" />
                </button>
            </div>
            <div className="v-center">
                <TooltipBottom text="Manage my sidebar">
                    <button ref={cogBtnRef} className="w-9 h-9 flex border-gray-500 rounded-md mr-1 justify-center items-center cursor-pointer hover:bg-[#5e3660] hover:rounded-md" onClick={openChannelOptions}>
                        <img className="w-5 h-5" src="/faCog.svg" alt="icon" />
                    </button>
                </TooltipBottom>
                <TooltipBottom text="New message">
                    <button className="w-9 h-9 border-gray-500 rounded-md flex justify-center items-center hover:bg-[#5e3660] hover:rounded-md cursor-pointer">
                        <img className="w-5 h-5" src="/faEdit.svg" alt="icon" />
                    </button>
                </TooltipBottom>
            </div>
            {showWorkspace && typeof window !== "undefined" && createPortal(
                <div ref={workspaceMenuRef} className="fixed z-[9999]" style={{ top: workspacePos.top, left: workspacePos.left }}>
                    <WorkspaceMenu onClose={() => setShowWorkspace(false)} />
                </div>, document.body
            )}
            {showChannelOptions && typeof window !== "undefined" && createPortal(
                <div ref={channelOptionsMenuRef} className="fixed z-[9999]" style={{ top: channelOptionsPos.top, left: channelOptionsPos.left }}>
                    <ChannelOptionsMenu />
                </div>, document.body
            )}
        </section>
    );
}
