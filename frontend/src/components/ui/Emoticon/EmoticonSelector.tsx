"use client";

import React, { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import { tabs } from "@/temp/emoticonTabs";
import { emoticonCatalog, type EmoticonEntry } from "@/temp/emoticonCatalog";
import { useMessage } from "@/hooks/useMessage";
import { EmoticonGrid, EmoticonFooter } from "./EmoticonGrid";

export type EmoticonSelectorProps = {
  messageId?: number;
  onSelected?: () => void;
  onInsert?: (code: string) => void;
};

const CATALOG_TYPES = new Set(["face", "person", "animal"]);

export default function EmoticonSelector({ messageId, onSelected, onInsert }: EmoticonSelectorProps) {
  const [activeTab, setActiveTab] = useState<string>("face");
  const [hovered, setHovered] = useState<EmoticonEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { toggleEmoticon } = useMessage();

  const activeTabData = tabs.find((tab) => tab.type === activeTab);
  useEffect(() => { setHovered(null); }, [activeTab]);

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
    if (onInsert) { onInsert(`:${entry.code}:`); onSelected?.(); return; }
    if (!messageId) return;
    toggleEmoticon({ message_id: messageId, code: entry.numericCode });
    onSelected?.();
  };

  return (
    <div className="relative h-115 w-96 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md">
      {/* Tab bar */}
      <div className="flex h-10 items-center border-b border-gray-200 bg-white px-2">
        {tabs.map((tab) => (
          <button key={tab.type} type="button" onClick={() => setActiveTab(tab.type)}
            className={`flex h-10 w-9 items-center justify-center transition ${activeTab === tab.type ? "border-b-2 border-pink-900" : "opacity-60 hover:opacity-100"}`}>
            <Image src={`/Emoticon/header/${tab.label}`} alt={tab.type} width={20} height={20} className="pointer-events-none" />
          </button>
        ))}
      </div>

      {/* Search / label */}
      <div className="border-gray-200 px-5.5 py-1">
        {activeTab === "Search" ? (
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search all emoji"
            className="mt-2.5 w-full rounded-lg border border-gray-400 bg-white px-3 py-2 text-[15px] font-medium text-gray-950 text-sm outline-none transition-all duration-200 focus:border-blue-900 focus:ring-4 focus:ring-blue-300" />
        ) : (
          <div className="text-[12px] font-semibold text-gray-700">{activeTabData.content}</div>
        )}
      </div>

      <EmoticonGrid emoticons={visibleEmoticons} hovered={hovered} onHover={setHovered} onPick={pickEmoticon} />
      <EmoticonFooter hovered={hovered} />
    </div>
  );
}
