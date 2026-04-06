"use client";

import { useState, useRef, useEffect } from "react";
import { Tabs } from "./ChannelBar/Taps";
import { TabsContent } from "./ChannelBar/TapsContent";
import { TabsTrigger } from "./ChannelBar/TapsTrigger";
import ChannelMelu from "./ChannelBar/ChannelMenu";
import { Plus } from "lucide-react";
import { useMessage } from "@/hooks/useMessage";
import { useChannel } from "@/hooks/useChannel";
import { resolveMediaUrl } from "@/lib/utils";
import { CanvasDropdown } from "./ChannelBar/CanvasDropdown";
import { FilesPreview, FilesView } from "./ChannelBar/FilesView";

const TopBarNavigation = () => {
  const [plusOpen, setPlusOpen] = useState(false);
  const [canvasHover, setCanvasHover] = useState(false);
  const [filesHover, setFilesHover] = useState(false);
  const plusRef = useRef<HTMLDivElement>(null);
  const canvasTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const filesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { messagesByChannel } = useMessage();
  const { currentChannel } = useChannel();

  const allFiles = (currentChannel ? (messagesByChannel[currentChannel] ?? []) : [])
    .flatMap((m) => m.files ?? [])
    .map((f) => ({ url: resolveMediaUrl(f.url) ?? f.url ?? "", name: f.name ?? "file", mime: f.mime_type ?? "" }));
  const imageFiles = allFiles.filter((f) => f.mime.startsWith("image/") || f.mime.startsWith("video/"));
  const otherFiles = allFiles.filter((f) => !f.mime.startsWith("image/") && !f.mime.startsWith("video/"));

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (plusRef.current && !plusRef.current.contains(e.target as Node)) setPlusOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleCanvasEnter = () => { if (canvasTimer.current) clearTimeout(canvasTimer.current); setCanvasHover(true); };
  const handleCanvasLeave = () => { canvasTimer.current = setTimeout(() => setCanvasHover(false), 150); };
  const handleFilesEnter = () => { if (filesTimer.current) clearTimeout(filesTimer.current); setFilesHover(true); };
  const handleFilesLeave = () => { filesTimer.current = setTimeout(() => setFilesHover(false), 150); };

  return (
    <Tabs defaultValue="messages">
      <div className="flex items-center border-b border-gray-700">
        <TabsTrigger value="messages">
          <img src="/images/channel/messages.svg" alt="Messages" className="w-4 m-1" /> Messages
        </TabsTrigger>
        <div className="relative" onMouseEnter={handleCanvasEnter} onMouseLeave={handleCanvasLeave}>
          <TabsTrigger value="canvas">
            <img src="/images/channel/canvas.svg" alt="Canvas" className="w-4 h-6 m-1" /> Add canvas
          </TabsTrigger>
          {canvasHover && <CanvasDropdown onClose={() => setCanvasHover(false)} />}
        </div>
        <div className="relative" onMouseEnter={handleFilesEnter} onMouseLeave={handleFilesLeave}>
          <TabsTrigger value="file">
            <img src="/images/channel/files.svg" alt="Files" className="w-4 h-4 m-1" /> Files
          </TabsTrigger>
          {filesHover && <FilesPreview images={imageFiles} />}
        </div>
        <div ref={plusRef} className="relative flex items-center cursor-pointer">
          <button onClick={() => setPlusOpen((v) => !v)} className={`flex items-center justify-center w-[30px] h-[30px] cursor-pointer rounded-full hover:bg-(--dark-background) transition-transform duration-100 ease-in-out ${plusOpen ? "rotate-45" : "rotate-0"}`} aria-label="Add tab">
            <Plus className="w-4 h-4" />
          </button>
          {plusOpen && <ChannelMelu onClose={() => setPlusOpen(false)} />}
        </div>
      </div>
      <TabsContent value="file">
        <FilesView images={imageFiles} others={otherFiles} />
      </TabsContent>
    </Tabs>
  );
};

export default TopBarNavigation;
