"use client";

import { useChannel } from "@/hooks/useChannel";
import { useMessage } from "@/hooks/useMessage";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useEffect, useRef, useMemo, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import ChannelOverview from "@/components/ui/Channel/ChannelOverview";
import { usePanel } from "@/providers/panelProvider";
import { useSocket } from "@/providers/socketProvider";
import { MentionUser } from "@/components/ui/Message/MentionPicker";
import { decodeChannelSlug, chatPath } from "@/lib/channelSlug";
import { groupMessagesByDate } from "./utils/dateGrouping";
import { DateGroup } from "./components/DateGroup";
import { useRouteLoading } from "@/providers/routeLoadingProvider";

export default function Page() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const highlightMessageId = searchParams ? Number(searchParams.get("messageId")) || null : null;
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
  const { startLoading } = useRouteLoading();
  const { stopLoading } = useRouteLoading();
  
  useEffect(() => {
    if (!channelId || Number.isNaN(channelId)) return;
    startLoading()
    const hasChannel = channels.some((c) => c.id === channelId);
    const hasMessages = messagesByChannel[channelId] !== undefined;

    if (hasChannel || hasMessages) {
      stopLoading()
    }
  }, [channelId, channels, messagesByChannel]);

  useEffect(() => {
    if (channelId && !Number.isNaN(channelId) && currentChannel !== channelId) setCurrentChannel(channelId);
    if (currentWorkspaceId == null && typeof window !== "undefined") {
      const wsId = localStorage.getItem("currentWorkspaceId");
      if (wsId && Number(wsId) > 0) setCurrentWorkspaceId(Number(wsId));
    }
  }, [channelId]);

  useEffect(() => {
    if (!socket || !channelId || Number.isNaN(channelId)) return;
    socket.emit("CHANNEL_MEMBERS_GET", { channel_id: channelId });
    const handler = (data: { channel_id: number; members: MentionUser[] }) => { if (data.channel_id === channelId) setChannelMembers(data.members); };
    socket.on("CHANNEL_MEMBERS", handler);
    return () => { socket.off("CHANNEL_MEMBERS", handler); };  
  }, [socket, channelId]);

  useEffect(() => { if (Number.isNaN(channelId)) return; closeThread(); closePanel(); }, [channelId]);

  const messages = messagesByChannel[channelId] ?? [];
  const rootMessages = messages.filter((item) => item.parent_id === null);
  const dated = useMemo(() => groupMessagesByDate(rootMessages), [rootMessages]);

  useEffect(() => {
    if (highlightMessageId && highlightRef.current) {
      highlightRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      setActiveHighlight(highlightMessageId);
      const t = setTimeout(() => setActiveHighlight(null), 3000);
      return () => clearTimeout(t);
    } else {
      const el = scrollRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    }
  }, [rootMessages.length, channelId, highlightMessageId]);

  useEffect(() => {
    if (messagesByChannel[channelId]) {
      stopLoading(); //  stop when data ready
    }
  }, [channelId, messagesByChannel]);

  return (
    <div ref={scrollRef} className="relative z-10 h-full overflow-y-auto">
      <ChannelOverview />
      {dated.map((group) => (
        <DateGroup key={group.key} group={group} highlightMessageId={highlightMessageId} activeHighlight={activeHighlight} highlightRef={highlightRef} channelMembers={channelMembers} bookmarkedIds={bookmarkedIds} onToggleBookmark={toggleBookmark} />
      ))}
    </div>
  );
}
