"use client";

import { createContext, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import { useSocket } from "@/providers/socketProvider";
import { ChannelMessage, ThreadPreview } from "@/types/message";
import { usePanel } from "@/providers/panelProvider";
import { useRouter } from "next/navigation";
import { MessageContextType } from "@/types/message";
import { requestNotificationPermission } from "./message/message.notifications";
import { buildMessageActions } from "./message/useMessageActions";
import { useSocketMessageHandlers } from "./message/useSocketMessageHandlers";

export type { MessageContextType };
export const MessageContext = createContext<MessageContextType | undefined>(undefined);

export const MessageProvider = ({ children }: { children: React.ReactNode }) => {
  const { socket } = useSocket();
  const { user } = useAuth();
  const { currentChannel, setCurrentChannel } = useChannel();
  const router = useRouter();
  const [messagesByChannel, setMessagesByChannel] = useState<Record<number, ChannelMessage[]>>({});
  const [threadMessagesByParent, setThreadMessagesByParent] = useState<Record<number, ChannelMessage[]>>({});
  const [threadPreviewsByParent, setThreadPreviewsByParent] = useState<Record<number, ThreadPreview>>({});
  const [unreadByChannel, setUnreadByChannel] = useState<Record<number, number>>({});
  const [activeThreadParent, setActiveThreadParent] = useState<ChannelMessage | null>(null);
  const [mentionCount, setMentionCount] = useState(0);
  const currentChannelRef = useRef<number | null>(null);
  const selfIdRef = useRef<number | null>(null);

  useEffect(() => { requestNotificationPermission(); }, []);
  useEffect(() => {
    const handler = (e: Event) => { const url = (e as CustomEvent<{ url: string }>).detail?.url; if (url) router.push(url); };
    window.addEventListener("notification-navigate", handler);
    return () => window.removeEventListener("notification-navigate", handler);
  }, [router]);

  const senderId = useMemo(() => { const rawId = user?.id; if (!rawId) return null; const n = Number(rawId); return Number.isNaN(n) ? null : n; }, [user?.id]);
  useEffect(() => { currentChannelRef.current = currentChannel; }, [currentChannel]);
  useEffect(() => { selfIdRef.current = senderId; }, [senderId]);

  const upsertIncomingMessage = useCallback((message: ChannelMessage) => {
    setMessagesByChannel((prev) => {
      const channelMessages = prev[message.channel_id] ?? [];
      const exists = channelMessages.some((item) => item.id === message.id);
      const nextChannelMessages = exists ? channelMessages.map((item) => (item.id === message.id ? message : item)) : [...channelMessages, message];
      return { ...prev, [message.channel_id]: nextChannelMessages };
    });
    const isOwnMessage = message.sender_id === selfIdRef.current;
    const isActiveChannel = currentChannelRef.current === message.channel_id;
    if (!isActiveChannel && !isOwnMessage) {
      setUnreadByChannel((prev) => ({ ...prev, [message.channel_id]: (prev[message.channel_id] ?? 0) + 1 }));
    }
  }, []);

  const actions = buildMessageActions(socket, senderId, currentChannel);

  useSocketMessageHandlers(socket, activeThreadParent, setMessagesByChannel, setThreadMessagesByParent, setThreadPreviewsByParent, setUnreadByChannel, setMentionCount, upsertIncomingMessage, actions.requestMessages, actions.requestThreadMessages);

  const { openThread: signalPanelThread } = usePanel();
  const openThread = (message: ChannelMessage) => { setActiveThreadParent(message); actions.requestThreadMessages(message.id, message.channel_id); signalPanelThread(); };
  const closeThread = () => setActiveThreadParent(null);
  const clearUnread = (channelId: number) => setUnreadByChannel((prev) => ({ ...prev, [channelId]: 0 }));
  const clearMentions = () => setMentionCount(0);

  useEffect(() => {
    if (!currentChannel) return;
    actions.requestMessages(currentChannel);
    clearUnread(currentChannel);
  }, [currentChannel, socket]);

  return (
    <MessageContext.Provider value={{ messagesByChannel, threadMessagesByParent, threadPreviewsByParent, unreadByChannel, mentionCount, activeThreadParent, ...actions, openThread, closeThread, clearUnread, clearMentions }}>
      {children}
    </MessageContext.Provider>
  );
};
