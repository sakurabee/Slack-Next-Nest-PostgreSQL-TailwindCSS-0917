'use client'

// @author:Ra IlGwon

import React, { useState, useRef, useEffect } from 'react'
import { useChannel } from '@/hooks/useChannel';
import { useAuth } from '@/hooks/useAuth';
import IconButton from '../IconButton';
import HuddleButton from '../HuddleButton';
import { TooltipBottom } from '../TooltipBottom';
import { Bell, Search, MoreVertical, Star } from 'lucide-react';
import MoreActionPannel from '../Menu/MoreActionPannel';
import Moreactions from '../Menu/MoreActions';
import { resolveMediaUrl } from '@/lib/utils';
import ChannelInfo from '../ChannelInfo';

function peerStatusClass(status?: string) {
    switch (status) {
        case "away": return "bg-amber-400";
        case "busy": return "bg-red-500";
        case "offline": return "bg-gray-400";
        default: return "bg-emerald-500";
    }
}

const ChannelHeader = () => {
    const [openMoreActionPanel, setOpenMoreActionPanel] = useState(false);
    const moreActionsRef = useRef<HTMLDivElement>(null);
    const { currentChannelTitle, channels, currentChannel } = useChannel();
    const { user } = useAuth();
    const selfId = user?.id != null ? Number(user.id) : null;

    useEffect(() => {
        if (!openMoreActionPanel) return;
        const handler = (e: MouseEvent) => {
            if (moreActionsRef.current && !moreActionsRef.current.contains(e.target as Node)) {
                setOpenMoreActionPanel(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [openMoreActionPanel]);

    const title = currentChannelTitle ?? 'Channel';
    const currentCh = channels.find((c) => c.id === currentChannel);
    const isDm = currentCh?.isDM ?? false;

    // For DMs, find the peer member (not the current user)
    const dmPeer = isDm
        ? (currentCh?.members ?? []).find((m) => m.id !== selfId)
        : null;
    const dmAvatar = resolveMediaUrl(dmPeer?.avatar ?? undefined) ?? "/sidebar/init-avatar.png";
    const [channelInfo, setChannelInfo] = useState(false)

    return (
        <div>
            <div className="flex items-center justify-between px-4 p-2.5 h-12 bg-[var(--background)] text-[var(--foreground)]" style={{ padding: '10px 20px' }}>
                {/* LEFT */}
                <div className="flex items-center gap-2 cursor-pointer"  >
                    <TooltipBottom text="Move channel">
                        <IconButton icon={<Star size={16} />} label="Favorite" />
                    </TooltipBottom>
                    {isDm ? (
                        <div className="flex items-center gap-2 cursor-pointer">
                            <div className="relative h-6 w-6 shrink-0">
                                <img src={dmAvatar} alt="" className="h-6 w-6 rounded object-cover" />
                                <span
                                    className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-white ${peerStatusClass(dmPeer?.status)}`}
                                />
                            </div>
                            <h1 className="font-semibold text-sm">{title}</h1>
                        </div>
                    ) : (
                        <div className="relative">
                            <h1
                                className="font-semibold text-sm cursor-pointer"
                                onClick={() => setChannelInfo(true)}
                            >
                                <TooltipBottom text={isDm ? 'View profile' : 'Get channel details'}>
                                    {`# ${title}`}
                                </TooltipBottom>

                            </h1>

                            {channelInfo && (
                                <>
                                    {/* 🔲 Background overlay */}
                                    <div
                                        className="fixed inset-0 bg-black/30 z-40"
                                        onClick={() => setChannelInfo(false)}
                                    />

                                    {/* 📦 ChannelInfo */}
                                    <div
                                        className="absolute w-150 top-full left-0 mt-2 z-50"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <ChannelInfo
                                            onClose={() => setChannelInfo(false)}
                                            channelName={`#${title}`}
                                            channelNumericId={currentCh?.id}
                                            creatorId={currentCh?.creator_id}
                                            creatorName={currentCh?.creator_name ?? undefined}
                                            createdAt={currentCh?.created_at ?? undefined}
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>
                {/* RIGHT */}
                <div className="flex items-center gap-2">
                    <div className="flex px-2 rounded-md cursor-pointer">
                        <TooltipBottom text='Start huddle'>
                            <HuddleButton />
                        </TooltipBottom>
                    </div>
                    <div ref={moreActionsRef} className="flex items-center gap-2 relative">
                        <TooltipBottom text="Edit notifications">
                            <IconButton icon={<Bell size={16} />} label="Notifications" />
                        </TooltipBottom>
                        <TooltipBottom text="Search Ctrl+F">
                            <IconButton icon={<Search size={16} />} label="Search" />
                        </TooltipBottom>
                        <TooltipBottom text="More actions">
                            <IconButton onClick={() => setOpenMoreActionPanel(!openMoreActionPanel)} icon={<MoreVertical size={16} />} label="More" />
                        </TooltipBottom>
                        {openMoreActionPanel && (
                            <div className="absolute top-5 right-0">
                                <Moreactions />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChannelHeader;
