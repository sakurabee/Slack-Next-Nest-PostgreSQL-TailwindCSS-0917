"use client";

import React, { useState, useRef, useEffect } from "react";
import { useChannel } from "@/hooks/useChannel";
import { useAuth } from "@/hooks/useAuth";
import IconButton from "../IconButton";
import MoreIconButton from "../MoreIconButton ";
import HuddleButton from "../HuddleButton";
import { TooltipBottom } from "../TooltipBottom";
import { Bell, MoreVertical, User } from "lucide-react";
import Moreactions from "../Menu/MoreActions";
import ChannelInfo from "../ChannelInfo";
import { DmHeader } from "./ChannelHeader/DmHeader";

const ChannelHeader = () => {
    const [openMoreActionPanel, setOpenMoreActionPanel] = useState(false);
    const [channelInfo, setChannelInfo] = useState(false);
    const moreActionsRef = useRef<HTMLDivElement>(null);
    const { currentChannelTitle, channels, currentChannel } = useChannel();
    const { user } = useAuth();
    const selfId = user?.id != null ? Number(user.id) : null;

    useEffect(() => {
        if (!openMoreActionPanel) return;
        const handler = (e: MouseEvent) => { if (moreActionsRef.current && !moreActionsRef.current.contains(e.target as Node)) setOpenMoreActionPanel(false); };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [openMoreActionPanel]);

    const title = currentChannelTitle ?? "Channel";
    const currentCh = channels.find((c) => c.id === currentChannel);
    const isDm = currentCh?.isDM ?? false;
    const dmPeer = isDm ? (currentCh?.members ?? []).find((m) => m.id !== selfId) : null;

    return (
        <div>
            <div className="flex items-center justify-between px-4 p-2.5 h-12 bg-[var(--background)] text-[var(--foreground)]" style={{ padding: "10px 20px" }}>
                <div className="flex items-center gap-2">
                    <TooltipBottom text="Move channel"><IconButton icon={<span>★</span>} /></TooltipBottom>
                    {isDm ? (
                        <DmHeader peer={dmPeer} title={title} />
                    ) : (
                        <div className="relative">
                            <h1 className="font-bold text-xl cursor-pointer flex items-center gap-1" onClick={() => setChannelInfo(true)}>
                                <TooltipBottom text="Get channel details">
                                    <>
                                        {currentCh?.is_private ? (
                                            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z" /></svg>
                                        ) : <span>#</span>}
                                        {title}
                                    </>
                                </TooltipBottom>
                            </h1>
                            {channelInfo && (
                                <>
                                    <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setChannelInfo(false)} />
                                    <div className="absolute w-150 top-full left-0 mt-2 z-50" onClick={(e) => e.stopPropagation()}>
                                        <ChannelInfo onClose={() => setChannelInfo(false)} channelName={`#${title}`} channelNumericId={currentCh?.id} creatorId={currentCh?.creator_id} creatorName={currentCh?.creator_name ?? undefined} createdAt={currentCh?.created_at ?? undefined} />
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-1">
                    <TooltipBottom text="Members of this channel">
                        <IconButton icon={<User size={16} />} label={isDm ? undefined : String(currentCh?.members?.length ?? 0)} />
                    </TooltipBottom>
                    <div className="flex px-2 rounded-md cursor-pointer">
                        <TooltipBottom text="Start huddle"><HuddleButton label="Huddle" /></TooltipBottom>
                    </div>
                    <div ref={moreActionsRef} className="flex items-center gap-2 relative">
                        <TooltipBottom text="Edit notifications"><IconButton icon={<Bell size={16} />} /></TooltipBottom>
                        <TooltipBottom text="More actions">
                            <MoreIconButton onClick={() => setOpenMoreActionPanel(!openMoreActionPanel)} icon={<MoreVertical size={19} />} />
                        </TooltipBottom>
                        {openMoreActionPanel && <div className="absolute top-5 right-0"><Moreactions /></div>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChannelHeader;
