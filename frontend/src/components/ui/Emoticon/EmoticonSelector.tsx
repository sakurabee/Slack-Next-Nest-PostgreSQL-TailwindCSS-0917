"use client";

import React, { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import { tabs } from "@/temp/emoticonTabs";
import { emoticonCatalog, emoticonImagePath, type EmoticonEntry } from "@/temp/emoticonCatalog";
import { useMessage } from "@/hooks/useMessage";

const hoverColors = [
  "#FFD700",
  "#FFB6C1",
  "#87CEFA",
  "#98FB98",
  "#FFA07A",
  "#DDA0DD",
  "#F08080",
  "#AFEEEE",
  "#FFE4B5",
];

function stringToColor(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h = hash % 360;
  return `hsl(${h}, 70%, 85%)`;
}

export type EmoticonSelectorProps = {
  messageId?: number;
  onSelected?: () => void;
  /** When provided, clicking an emoji inserts it into the input instead of reacting */
  onInsert?: (code: string) => void;
};

const CATALOG_TYPES = new Set(["face", "person", "animal"]);

export default function EmoticonSelector({ messageId, onSelected, onInsert }: EmoticonSelectorProps) {
  const [activeTab, setActiveTab] = useState<string>("face");
  const [hovered, setHovered] = useState<EmoticonEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { toggleEmoticon } = useMessage();

  const activeTabData = tabs.find((tab) => tab.type === activeTab);

  useEffect(() => {
    setHovered(null);
  }, [activeTab]);

  const visibleEmoticons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (activeTab === "Search") {
      if (!q) return emoticonCatalog;
      return emoticonCatalog.filter((e) => e.title.toLowerCase().includes(q) || e.code.includes(q));
    }
    if (!CATALOG_TYPES.has(activeTab)) return [];
    return emoticonCatalog.filter((e) => e.type === activeTab);
  }, [activeTab, searchQuery]);

  if (!activeTabData) return null;

  const pickEmoticon = (entry: EmoticonEntry) => {
    if (onInsert) {
      // Insert mode: put :code: shortcode into the message input
      onInsert(`:${entry.code}:`);
      onSelected?.();
      return;
    }
    if (!messageId) return;
    toggleEmoticon({ message_id: messageId, code: entry.numericCode });
    onSelected?.();
  };

  return (
    <div className="relative h-115 w-96 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md">
      <div className="flex h-10 items-center border-b border-gray-200 bg-white px-2">
        {tabs.map((tab) => (
          <button
            key={tab.type}
            type="button"
            onClick={() => setActiveTab(tab.type)}
            className={`flex h-10 w-9 items-center justify-center transition ${activeTab === tab.type ? "border-b-2 border-pink-900" : "opacity-60 hover:opacity-100"
              }`}
          >
            <Image
              src={`/Emoticon/header/${tab.label}`}
              alt={tab.type}
              width={20}
              height={20}
              className="pointer-events-none"
            />
          </button>
        ))}
      </div>

      <div className="border-gray-200 px-5.5 py-1">
        {activeTab === "Search" ? (
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search all emoji"
            className="mt-2.5 w-full rounded-lg border border-gray-400 bg-white px-3 py-2 text-[15px] font-medium text-gray-950 text-sm outline-none transition-all duration-200 focus:border-blue-900 focus:ring-4 focus:ring-blue-300"
          />
        ) : (
          <div className="text-[12px] font-semibold text-gray-700">{activeTabData.content}</div>
        )}
      </div>

      <div className="grid h-83 max-h-[320px] grid-cols-9 gap-1 overflow-y-auto pl-5 pr-2.5">
        {visibleEmoticons.map((entry) => {
          const hoverColor = stringToColor(entry.code);
          return (
            <button
              key={`${entry.type}-${entry.code}`}
              type="button"
              title={entry.title}
              onClick={() => pickEmoticon(entry)}
              onMouseEnter={() => setHovered(entry)}
              onMouseLeave={() => setHovered(null)}
              className="flex h-9 w-9 items-center justify-center rounded-md transition-colors duration-200 ease-in-out"
              style={{
                backgroundColor: hovered?.numericCode === entry.numericCode ? hoverColor : "transparent",
              }}
            >
              <Image
                src={emoticonImagePath(entry)}
                alt={entry.title}
                width={28}
                height={28}
                unoptimized
              />
            </button>
          );
        })}
      </div>

      <div className="absolute bottom-0 left-0 flex h-15 w-full items-center justify-between border-t border-gray-200 bg-gray-50 px-3 py-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          {hovered ? (
            <>
              <Image src={emoticonImagePath(hovered)} alt="" width={36} height={36} unoptimized />
              <span className="capitalize">{hovered.title}</span>
            </>
          ) : (
            <span className="ml-1 text-[12px] text-gray-500">Pick a reaction</span>
          )}
        </div>
        <button type="button" className="flex items-center gap-1 pr-3 text-[14.4px] font-semibold text-[#3f3f3fb3]">
          <img src="/Emoticon/face/hand.png" alt="" width={22} height={22} />
          Skin Tone
        </button>
      </div>
    </div>
  );
}
