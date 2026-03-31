

// @author:Ra IlGwon

import React, { useState, useRef, useEffect } from 'react'
import { Tabs } from './ChannelBar/Taps'
import { TabsContent } from './ChannelBar/TapsContent'
import { TabsTrigger } from './ChannelBar/TapsTrigger'
import ChannelMelu from './ChannelBar/ChannelMenu'
import { FilePlus, MessageCircle, Plus } from 'lucide-react'

const TopBarNavigation = () => {
  const [open, setopen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setopen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <Tabs defaultValue="messages">
      <div className="flex items-center border-b border-gray-700">
        <TabsTrigger value="messages"><MessageCircle className='w-4 m-1' /> Messages</TabsTrigger>
        <TabsTrigger value="canvas"><svg
          viewBox="0 0 20 20"
          className="w-4 h-6 m-1"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M4 1a.75.75 0 0 1 .75.75v1.5h1.5a.75.75 0 0 1 0 1.5h-1.5v1.5a.75.75 0 0 1-1.5 0v-1.5h-1.5a.75.75 0 0 1 0-1.5h1.5v-1.5A.75.75 0 0 1 4 1m5.25.5a.75.75 0 0 0 0 1.5h5.5A2.25 2.25 0 0 1 17 5.25v5.5h-4.75a1.5 1.5 0 0 0-1.5 1.5V17h-5.5A2.25 2.25 0 0 1 3 14.75v-5.5a.75.75 0 0 0-1.5 0v5.5a3.75 3.75 0 0 0 3.75 3.75h5.736c.729 0 1.428-.29 1.944-.805l4.765-4.765a2.75 2.75 0 0 0 .805-1.944V5.25a3.75 3.75 0 0 0-3.75-3.75zm3 14.753 4.003-4.003H12.25z"
            clipRule="evenodd"
          />
        </svg>Add canvas</TabsTrigger>
          <TabsTrigger value="file"><FilePlus className='m-1 w-4' /> File</TabsTrigger>
          <div ref={ref}>
            <Plus className={`transition-transform p-1 w-[30px] h-[30px] rounded-full hover:bg-[var(--dark-background)] duration-100 ease-in-out ${open ? "rotate-360" : "rotate-0"
              }`} onClick={() => setopen(true)} />
            {open && <ChannelMelu />}
          </div>
        </div>
        <TabsContent value="messages">Messages content</TabsContent>
        <TabsContent value="canvas">Canvas content</TabsContent>
        <TabsContent value="file">File</TabsContent>
    </Tabs>
  )
}

export default TopBarNavigation
