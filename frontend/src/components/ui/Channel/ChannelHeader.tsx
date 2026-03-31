'use client'

// @author:Ra IlGwon

import React, { useState } from 'react'
import { useChannel } from '@/hooks/useChannel';
import IconButton from '../IconButton';
import HuddleButton from '../HuddleButton';
import { TooltipBottom } from '../TooltipBottom';
import { Bell, Search, MoreVertical, Star, User } from 'lucide-react';
import MoreActionPannel from '../Menu/MoreActionPannel';
import Moreactions from '../Menu/MoreActions';

const ChannelHeader = () => {

    const [openMoreActionPanel, setOpenMoreActionPanel] = useState(false)
    const { currentChannelTitle, channels, currentChannel } = useChannel();
    const title = currentChannelTitle ?? 'Channel';
    const isDm = channels.find((c) => c.id === currentChannel)?.isDM ?? false;

    return (
        <div>
            <div className="flex items-center justify-between px-4 p-2.5 h-12 bg-[var(--background)] text-[var(--foreground)] " style={{ padding: '10px 20px', }}>
                {/* LEFT */}
                <div className="flex items-center gap-2">
                    <TooltipBottom text="Move channel">
                        <IconButton icon={<Star size={16} />} label="Favorite" />
                    </TooltipBottom>
                    <TooltipBottom text='Get channel datails'>
                        <h1 className="font-semibold text-sm cursor-pointer">{isDm ? title : `# ${title}`}</h1>
                    </TooltipBottom>
                </div>
                {/* RIGHT */}
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 px-2 rounded-md text-[var(--foreground)] text-sm hover:bg-[var(--dark-background)] hover:text-[var(--foreground)] cursor-pointer" style={{ border: "1px solid #444343" }}>
                        <TooltipBottom text='View all nembers of this channel'>
                            <User className='px-1' />
                        </TooltipBottom>
                        <span className="font-medium">12</span>
                    </div>
                    <div className="flex px-2 rounded-md  cursor-pointer" >
                        <TooltipBottom text='Start huddle in channel'>
                            <HuddleButton />
                        </TooltipBottom>
                    </div>
                    <div className="flex items-center gap-2 relative">
                    <TooltipBottom text="Edit notifications">
                        <IconButton icon={<Bell size={16} />}
                            label="Notifications" />
                    </TooltipBottom>
                    <TooltipBottom text="Search in channel Ctrl+F">
                        <IconButton icon={<Search size={16} />}
                            label="Search" />
                    </TooltipBottom>
                    <TooltipBottom text="More action">
                        <IconButton onClick={()=>setOpenMoreActionPanel(!openMoreActionPanel)}  icon={<MoreVertical size={16} />} label="More" />
                    </TooltipBottom>
                    {openMoreActionPanel && <div className="absolute top-5 right-0"><Moreactions /></div>}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChannelHeader
