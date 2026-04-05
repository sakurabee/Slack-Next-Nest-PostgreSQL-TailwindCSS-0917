"use client";

import MessageItem from "@/components/ui/Message/MessageItem";
import { useChannel } from "@/hooks/useChannel";
import { useMessage } from "@/hooks/useMessage";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useEffect, useRef, useMemo, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import ChannelOverview from "@/components/ui/Channel/ChannelOverview";
import { ChannelMessage } from "@/types/message";
import { usePanel } from "@/providers/panelProvider";
import { useSocket } from "@/providers/socketProvider";
import { MentionUser } from "@/components/ui/Message/MentionPicker";
import { decodeChannelSlug } from "@/lib/channelSlug";
import { chatPath } from "@/lib/channelSlug";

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
  const router = useRouter();
  const searchParams = useSearchParams();
  const highlightMessageId = searchParams ? Number(searchParams.get('messageId')) || null : null;

  const { channels, currentChannel, setCurrentChannel, currentWorkspaceId, setCurrentWorkspaceId } = useChannel();
  const { messagesByChannel, closeThread } = useMessage();
  const { closePanel } = usePanel();
  const { socket } = useSocket();
  const decoded = decodeChannelSlug(params?.id ?? "");
  const channelId = decoded?.id ?? 0;

  const [channelMembers, setChannelMembers] = useState<MentionUser[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const [activeHighlight, setActiveHighlight] = useState<number | null>(null);
  const { bookmarkedIds, toggleBookmark } = useBookmarks();

  // Access guard: redirect uninvited users away from private channels
  useEffect(() => {
    if (!channelId || channels.length === 0) return;
    const channel = channels.find((c) => c.id === channelId);
    if (channel && channel.is_private && channel.is_member === false) {
      // Find first accessible channel to redirect to
      const fallback = channels.find((c) => !c.isDM && c.is_member !== false);
      if (fallback) {
        setCurrentChannel(fallback.id);
        router.replace(chatPath(fallback.id, fallback.isDM));
      }
    }
  }, [channelId, channels]);

  useEffect(() => {
    if (channelId && !Number.isNaN(channelId) && currentChannel !== channelId) {
      setCurrentChannel(channelId);
    }
    // Ensure workspace context is set from localStorage
    if (currentWorkspaceId == null && typeof window !== "undefined") {
      const wsId = localStorage.getItem("currentWorkspaceId");
      if (wsId && Number(wsId) > 0) {
        setCurrentWorkspaceId(Number(wsId));
      }
    }
  }, [channelId]);

  // Fetch channel members for mention rendering
  useEffect(() => {
    if (!socket || !channelId || Number.isNaN(channelId)) return;
    socket.emit("CHANNEL_MEMBERS_GET", { channel_id: channelId });
    const handler = (data: { channel_id: number; members: MentionUser[] }) => {
      if (data.channel_id === channelId) setChannelMembers(data.members);
    };
    socket.on("CHANNEL_MEMBERS", handler);
    return () => { socket.off("CHANNEL_MEMBERS", handler); };
  }, [socket, channelId]);

  // Close thread and profile panel whenever the channel changes
  useEffect(() => {
    if (Number.isNaN(channelId)) return;
    closeThread();
    closePanel();
  }, [channelId]);

  const messages = messagesByChannel[channelId] ?? [];
  const rootMessages = messages.filter((item) => item.parent_id === null);
  const dated = useMemo(() => groupMessagesByDate(rootMessages), [rootMessages]);

  // Scroll to highlighted message if messageId param is set, otherwise scroll to bottom
  useEffect(() => {
    if (highlightMessageId && highlightRef.current) {
      highlightRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setActiveHighlight(highlightMessageId);
      const t = setTimeout(() => setActiveHighlight(null), 3000);
      return () => clearTimeout(t);
    } else {
      const el = scrollRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    }
  }, [rootMessages.length, channelId, highlightMessageId]);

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
            <div
              key={item.id}
              ref={item.id === highlightMessageId ? highlightRef : undefined}
              className={item.id === activeHighlight ? 'bg-black/10 rounded transition-colors duration-500' : ''}
            >
              {item.is_system ? (
                <div className="flex items-center gap-2 px-5 py-2 text-[13px] text-[#616061]">
                  <svg className="w-4 h-4 shrink-0 text-[#1d9bd1]" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M10 2a8 8 0 1 0 0 16A8 8 0 0 0 10 2zm1 11H9v-2h2v2zm0-4H9V7h2v4z" />
                  </svg>
                  <span>{item.content}</span>
                </div>
              ) : (
                <MessageItem
                  message={item}
                  members={channelMembers}
                  isBookmarked={bookmarkedIds.has(item.id)}
                  onToggleBookmark={toggleBookmark}
                />
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
