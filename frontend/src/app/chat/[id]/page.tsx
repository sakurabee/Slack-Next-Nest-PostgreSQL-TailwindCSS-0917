"use client";

import MessageItem from "@/components/ui/Message/MessageItem";
import { useChannel } from "@/hooks/useChannel";
import { useMessage } from "@/hooks/useMessage";
import { useEffect, useRef, useMemo } from "react";
import { useParams } from "next/navigation";
import ChannelOverview from "@/components/ui/Channel/ChannelOverview";
import { ChannelMessage } from "@/types/message";
import { usePanel } from "@/providers/panelProvider";

function dateKey(iso?: string) {
  if (!iso) return new Date().toDateString();
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return new Date().toDateString();
  return d.toDateString();
}

function dateLabel(iso?: string) {
  const d = iso ? new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function groupMessagesByDate(messages: ChannelMessage[]) {
  const groups: { key: string; label: string; items: ChannelMessage[] }[] = [];
  for (const m of messages) {
    const key = dateKey(m.created_at);
    const label = dateLabel(m.created_at);
    const last = groups[groups.length - 1];
    if (!last || last.key !== key) {
      groups.push({ key, label, items: [m] });
    } else {
      last.items.push(m);
    }
  }
  return groups;
}

export default function Page() {
  const params = useParams<{ id: string }>();
  const { currentChannel, setCurrentChannel } = useChannel();
  const { messagesByChannel, closeThread } = useMessage();
  const { closePanel } = usePanel();
  const channelId = Number(params?.id);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!Number.isNaN(channelId) && currentChannel !== channelId) {
      setCurrentChannel(channelId);
    }
  }, []);

  // Close thread and profile panel whenever the channel changes
  useEffect(() => {
    if (Number.isNaN(channelId)) return;
    closeThread();
    closePanel();
  }, [channelId]);

  const messages = messagesByChannel[channelId] ?? [];
  const rootMessages = messages.filter((item) => item.parent_id === null);
  const dated = useMemo(() => groupMessagesByDate(rootMessages), [rootMessages]);

  // Always scroll to bottom whenever messages change or channel switches
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [rootMessages.length, channelId]);

  return (
    <div
      ref={scrollRef}
      className="relative z-10 h-full overflow-y-auto"
    >
      <ChannelOverview />

      {dated.map((group) => (
        <div key={group.key} className="relative">
          <div className="sticky top-0 z-20 flex justify-center py-3">
            <span className="rounded-full border border-[#e0e0e0] bg-[var(--background)] px-3 py-1 text-[12px] font-semibold text-[#616061] shadow-sm">
              {group.label}
            </span>
          </div>
          {group.items.map((item) => (
            <div key={item.id}>
              <MessageItem message={item} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
