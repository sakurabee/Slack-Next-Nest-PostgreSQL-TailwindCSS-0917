// @author:Ra IlGwon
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

function CanvasDropdown({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute top-full left-0 w-[350px] py-3 rounded-[7px] bg-background shadow-xl border border-gray-200 z-50 text-sm text-foreground">
      {[
        {
          icon: "/images/channel/New_blank_canvas.svg",
          label: "New blank canvas",
        },
        {
          icon: "/images/channel/Add_existing_canvas.svg",
          label: "Add existing canvas",
        },
        {
          icon: "/images/channel/Start_with_a_template.svg",
          label: "Start with a template",
        },
      ].map((item) => (
        <button
          key={item.label}
          onClick={onClose}
          className="w-full group flex items-center gap-3 px-[20px] py-[3px] hover:bg-[#1264a3] hover:text-white transition-colors cursor-pointer text-left"
        >
          <img src={item.icon} alt={item.label} className="w-[18px] h-[18px] group-hover:brightness-0 group-hover:invert" />
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}

function FilesPreview({ images }: { images: { url: string; name: string }[] }) {
  return (
    <div className="absolute top-full left-0 mt-1 w-[320px] rounded-xl bg-background shadow-xl border border-gray-200 p-3 z-50">
      <p className="text-[13px] font-semibold text-foreground mb-2">
        Photos and videos
      </p>
      {images.length === 0 ? (
        <p className="text-[12px] text-gray-400">
          No images in this channel yet.
        </p>
      ) : (
        <div className="flex gap-2 flex-wrap">
          {images.slice(0, 4).map((img, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={img.url}
              alt={img.name}
              className="w-[80px] h-[60px] object-cover rounded-md"
            />
          ))}
        </div>
      )}
    </div>
  );
}

function FilesView({
  images,
  others,
}: {
  images: { url: string; name: string }[];
  others: { url: string; name: string }[];
}) {
  const [search, setSearch] = useState("");
  const filteredImgs = images.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase()),
  );
  const filteredOthers = others.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="h-[100vh] overflow-y-auto bg-white px-4 py-4">
      <div className="flex items-center gap-4 border border-gray-300 rounded-md px-3 py-1.5 mb-5 focus-within:border-[#1264a3] focus-within:ring-4 focus-within:ring-[#B2CBDE]">
        <img src={"/images/channel/search.svg"} className={"w-[20px] h-[20px] opacity-65"}/>
        <input
          type="text"
          placeholder="Search files"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 outline-none text-[14px] text-[#1d1c1d] placeholder-gray-400 bg-transparent"
        />
      </div>
      {filteredImgs.length > 0 && (
        <div className="mb-6 mt-8">
          <p className="text-[14px] font-semibold text-[#1d1c1d] mb-3">
            Photos and videos
          </p>
          <div className="flex flex-wrap gap-3">
            {filteredImgs.map((f, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={f.url}
                alt={f.name}
                className="w-[160px] h-[120px] object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
              />
            ))}
          </div>
        </div>
      )}
      {filteredOthers.length > 0 && (
        <div>
          <p className="text-[14px] font-semibold text-[#1d1c1d] mb-3">Files</p>
          <div className="flex flex-col gap-2">
            {filteredOthers.map((f, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <span className="text-2xl">📎</span>
                <span className="text-[14px] text-[#1d1c1d] truncate">
                  {f.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      {filteredImgs.length === 0 && filteredOthers.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400 gap-2">
          {/* <span className="text-4xl">📂</span> */}
          <p className="text-sm">No files in this channel yet.</p>
        </div>
      )}
    </div>
  );
}

const TopBarNavigation = () => {
  const [plusOpen, setPlusOpen] = useState(false);
  const [canvasHover, setCanvasHover] = useState(false);
  const [filesHover, setFilesHover] = useState(false);
  const plusRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const filesRef = useRef<HTMLDivElement>(null);
  const canvasTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const filesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { messagesByChannel } = useMessage();
  const { currentChannel } = useChannel();

  const allFiles = (
    currentChannel ? (messagesByChannel[currentChannel] ?? []) : []
  )
    .flatMap((m) => m.files ?? [])
    .map((f) => ({
      url: resolveMediaUrl(f.url) ?? f.url ?? "",
      name: f.name ?? "file",
      mime: f.mime_type ?? "",
    }));
  const imageFiles = allFiles.filter(
    (f) => f.mime.startsWith("image/") || f.mime.startsWith("video/"),
  );
  const otherFiles = allFiles.filter(
    (f) => !f.mime.startsWith("image/") && !f.mime.startsWith("video/"),
  );

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (plusRef.current && !plusRef.current.contains(e.target as Node))
        setPlusOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleCanvasEnter = () => {
    if (canvasTimer.current) clearTimeout(canvasTimer.current);
    setCanvasHover(true);
  };
  const handleCanvasLeave = () => {
    canvasTimer.current = setTimeout(() => setCanvasHover(false), 150);
  };
  const handleFilesEnter = () => {
    if (filesTimer.current) clearTimeout(filesTimer.current);
    setFilesHover(true);
  };
  const handleFilesLeave = () => {
    filesTimer.current = setTimeout(() => setFilesHover(false), 150);
  };

  return (
    <Tabs defaultValue="messages">
      <div className="flex items-center border-b border-gray-700">
        <TabsTrigger value="messages">
          <img
            src="/images/channel/messages.svg"
            alt="Messages"
            className="w-4 m-1"
          />{" "}
          Messages
        </TabsTrigger>

        <div
          ref={canvasRef}
          className="relative"
          onMouseEnter={handleCanvasEnter}
          onMouseLeave={handleCanvasLeave}
        >
          <TabsTrigger value="canvas">
            <img
              src="/images/channel/canvas.svg"
              alt="Canvas"
              className="w-4 h-6 m-1"
            />
            Add canvas
          </TabsTrigger>
          {canvasHover && (
            <CanvasDropdown onClose={() => setCanvasHover(false)} />
          )}
        </div>

        <div
          ref={filesRef}
          className="relative"
          onMouseEnter={handleFilesEnter}
          onMouseLeave={handleFilesLeave}
        >
          <TabsTrigger value="file">
            <img
              src="/images/channel/files.svg"
              alt="Files"
              className="w-4 h-4 m-1"
            />
            Files
          </TabsTrigger>
          {filesHover && <FilesPreview images={imageFiles} />}
        </div>

        <div ref={plusRef} className="relative flex items-center cursor-pointer">
          <button
            onClick={() => setPlusOpen((v) => !v)}
            className={`flex items-center justify-center w-[30px] h-[30px] cursor-pointer rounded-full hover:bg-(--dark-background) transition-transform duration-100 ease-in-out ${plusOpen ? "rotate-45" : "rotate-0"}`}
            aria-label="Add tab"
          >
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
