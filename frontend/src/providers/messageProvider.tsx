"use client";

import { createContext, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import { useSocket } from "@/providers/socketProvider";
import { ChannelMessage, MessageCreatePayload, ThreadPreview } from "@/types/message";
import { getApiBaseUrl } from "@/config/publicBackend";
import { usePanel } from "@/providers/panelProvider";
import { chatPath } from "@/lib/channelSlug";
import { useRouter } from "next/navigation";

/** Fire a browser desktop notification if permission is granted.
 *  When clicked, focuses the app window and navigates to `targetUrl` if provided.
 */
function fireDesktopNotification(title: string, body: string, targetUrl?: string) {
  if (typeof window === "undefined") return;
  if (Notification.permission !== "granted") return;
  const n = new Notification(title, { body, icon: "/auth/slack_rgb.png" });
  if (targetUrl) {
    n.onclick = () => {
      window.focus();
      // Use the Next.js router via a custom event so we can navigate from outside React
      window.dispatchEvent(new CustomEvent("notification-navigate", { detail: { url: targetUrl } }));
      n.close();
    };
  }
}

/** Request notification permission once on first call. */
function requestNotificationPermission() {
  if (typeof window === "undefined") return;
  if (Notification.permission === "default") {
    Notification.requestPermission();
  }
}

export type MessageContextType = {
  messagesByChannel: Record<number, ChannelMessage[]>;
  threadMessagesByParent: Record<number, ChannelMessage[]>;
  threadPreviewsByParent: Record<number, ThreadPreview>;
  unreadByChannel: Record<number, number>;
  mentionCount: number;
  activeThreadParent: ChannelMessage | null;
  createMessage: (input: { content: string; parent_id?: number | null; channel_id?: number }) => void;
  createMessageWithFiles: (input: { content: string; files: File[]; parent_id?: number | null; channel_id?: number }) => Promise<void>;
  editMessage: (input: { id: number; content: string; channel_id?: number }) => void;
  deleteMessage: (input: { id: number; channel_id?: number }) => void;
  toggleEmoticon: (input: { message_id: number; code: number; channel_id?: number }) => void;
  requestMessages: (channelId?: number | null) => void;
  requestThreadMessages: (parentId: number, channelId?: number | null) => void;
  requestThreadPreview: (parentId: number, channelId: number) => void;
  openThread: (message: ChannelMessage) => void;
  closeThread: () => void;
  clearUnread: (channelId: number) => void;
  clearMentions: () => void;
};

export const MessageContext = createContext<MessageContextType | undefined>(undefined);

const EVENT = {
  MESSAGE_CREATE: "MESSAGE_CREATE",
  MESSAGE_CREATED: "MESSAGE_CREATED",
  MESSAGE_GET: "MESSAGE_GET",
  MESSAGE_THREAD_GET: "MESSAGE_THREAD_GET",
  MESSAGE_SEND: "MESSAGE_SEND",
  SEND_MESSAGE: "SEND_MESSAGE",
  MESSAGE_UPDATE: "MESSAGE_UPDATE",
  MESSAGE_UPDATED: "MESSAGE_UPDATED",
  MESSAGE_DELETE: "MESSAGE_DELETE",
  MESSAGE_DELETED: "MESSAGE_DELETED",
  /** Backend uses EMOTICON_* (see messages.gateway.ts) */
  EMOTICON_TOGGLE: "EMOTICON_TOGGLE",
  EMOTICON_TOGGLED: "EMOTICON_TOGGLED",
  EMOTICON_CREATED: "EMOTICON_CREATED",
} as const;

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

  // Keep refs so socket handlers always see the latest values without re-registering
  const currentChannelRef = useRef<number | null>(null);
  const selfIdRef = useRef<number | null>(null);

  // Request notification permission on mount
  useEffect(() => {
    requestNotificationPermission();
  }, []);

  // Listen for notification click navigation events dispatched by fireDesktopNotification
  useEffect(() => {
    const handler = (e: Event) => {
      const url = (e as CustomEvent<{ url: string }>).detail?.url;
      if (url) router.push(url);
    };
    window.addEventListener("notification-navigate", handler);
    return () => window.removeEventListener("notification-navigate", handler);
  }, [router]);

  const senderId = useMemo(() => {
    const rawId = user?.id;
    if (!rawId) return null;
    const numericId = Number(rawId);
    return Number.isNaN(numericId) ? null : numericId;
  }, [user?.id]);

  // Keep refs in sync so socket handlers always read the latest values
  useEffect(() => { currentChannelRef.current = currentChannel; }, [currentChannel]);
  useEffect(() => { selfIdRef.current = senderId; }, [senderId]);

  const upsertIncomingMessage = useCallback((message: ChannelMessage) => {
    setMessagesByChannel((prev) => {
      const channelMessages = prev[message.channel_id] ?? [];
      const exists = channelMessages.some((item) => item.id === message.id);
      const nextChannelMessages = exists
        ? channelMessages.map((item) => (item.id === message.id ? message : item))
        : [...channelMessages, message];
      return { ...prev, [message.channel_id]: nextChannelMessages };
    });

    // Use refs to always have the latest currentChannel and selfId — avoids stale closure bugs
    const isOwnMessage = message.sender_id === selfIdRef.current;
    const isActiveChannel = currentChannelRef.current === message.channel_id;
    if (!isActiveChannel && !isOwnMessage) {
      setUnreadByChannel((prev) => ({
        ...prev,
        [message.channel_id]: (prev[message.channel_id] ?? 0) + 1,
      }));
    }
  }, []); // stable — reads from refs, no deps needed

  const requestMessages = (channelId?: number | null) => {
    if (!socket) return;
    const id = channelId ?? currentChannel;
    if (!id) return;
    socket.emit(EVENT.MESSAGE_GET, { channel_id: id });
  };

  const requestThreadMessages = (parentId: number, channelId?: number | null) => {
    if (!socket) return;
    const id = channelId ?? currentChannel;
    if (!id) return;
    socket.emit(EVENT.MESSAGE_THREAD_GET, { parent_id: parentId, channel_id: id });
  };

  const requestThreadPreview = (parentId: number, channelId: number) => {
    if (!socket) return;
    socket.emit('MESSAGE_THREAD_PREVIEW_GET', { parent_id: parentId, channel_id: channelId });
  };

  const createMessage = ({
    content,
    parent_id = null,
    channel_id,
  }: {
    content: string;
    parent_id?: number | null;
    channel_id?: number;
  }) => {
    if (!socket || !senderId) return;
    const channelId = channel_id ?? currentChannel;
    if (!channelId) return;

    const payload: MessageCreatePayload = {
      content,
      sender_id: senderId,
      channel_id: channelId,
      parent_id,
    };

    socket.emit(EVENT.MESSAGE_CREATE, payload);
  };

  const createMessageWithFiles = async ({
    content,
    files,
    parent_id = null,
    channel_id,
  }: {
    content: string;
    files: File[];
    parent_id?: number | null;
    channel_id?: number;
  }) => {
    if (!socket || !senderId) return;
    const channelId = channel_id ?? currentChannel;
    if (!channelId) return;

    let uploadedFiles: { path: string; originalName: string; mimetype: string }[] = [];

    if (files.length > 0) {
      const formData = new FormData();
      files.forEach((f) => formData.append("files", f));

      // JWT is stored in localStorage — must send as Bearer token (middleware reads header only)
      const token = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;
      const res = await fetch(`${getApiBaseUrl()}/messages/upload`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });
      if (res.ok) {
        uploadedFiles = await res.json();
      } else {
        console.error("File upload failed:", res.status, await res.text());
      }
    }

    const payload = {
      content,
      sender_id: senderId,
      channel_id: channelId,
      parent_id,
      files: uploadedFiles,
    };

    socket.emit(EVENT.MESSAGE_CREATE, payload);
  };

  const editMessage = ({
    id,
    content,
    channel_id,
  }: {
    id: number;
    content: string;
    channel_id?: number;
  }) => {
    if (!socket) return;
    socket.emit(EVENT.MESSAGE_UPDATE, {
      id,
      content,
      channel_id: channel_id ?? currentChannel,
    });
  };

  const deleteMessage = ({
    id,
    channel_id,
  }: {
    id: number;
    channel_id?: number;
  }) => {
    if (!socket) return;
    socket.emit(EVENT.MESSAGE_DELETE, {
      id,
      channel_id: channel_id ?? currentChannel,
    });
  };

  const toggleEmoticon = ({
    message_id,
    code,
    channel_id,
  }: {
    message_id: number;
    code: number;
    channel_id?: number;
  }) => {
    if (!socket || !senderId) return;
    const ch = channel_id ?? currentChannel;
    socket.emit(EVENT.EMOTICON_TOGGLE, {
      message_id,
      code,
      creator_id: senderId,
      ...(ch != null ? { channel_id: ch } : {}),
    });
  };

  const clearUnread = (channelId: number) => {
    setUnreadByChannel((prev) => ({ ...prev, [channelId]: 0 }));
  };

  const clearMentions = () => setMentionCount(0);

  const { openThread: signalPanelThread } = usePanel();

  const openThread = (message: ChannelMessage) => {
    setActiveThreadParent(message);
    requestThreadMessages(message.id, message.channel_id);
    signalPanelThread();
  };

  const closeThread = () => {
    setActiveThreadParent(null);
  };

  useEffect(() => {
    if (!socket) return;

    const handleMessageCreated = (payload: { channel_id?: number; parent_id?: number | null }) => {
      if (payload?.channel_id) {
        requestMessages(payload.channel_id);
        if (payload.parent_id) {
          requestThreadMessages(payload.parent_id, payload.channel_id);
        }
        return;
      }
      requestMessages();
      if (activeThreadParent) {
        requestThreadMessages(activeThreadParent.id, activeThreadParent.channel_id);
      }
    };

    const handleMessageUpdated = (payload: { channel_id?: number }) => {
      if (payload?.channel_id) {
        requestMessages(payload.channel_id);
        return;
      }
      requestMessages();
    };

    const handleMessageDeleted = (payload: { id: number; channel_id?: number }) => {
      const channelId = payload?.channel_id;
      if (channelId) {
        // Remove from top-level messages
        setMessagesByChannel((prev) => ({
          ...prev,
          [channelId]: (prev[channelId] ?? []).filter((m) => m.id !== payload.id),
        }));
        // Remove from thread replies (in case it was a thread reply)
        setThreadMessagesByParent((prev) => {
          const next = { ...prev };
          for (const parentId of Object.keys(next)) {
            next[Number(parentId)] = next[Number(parentId)].filter((m) => m.id !== payload.id);
          }
          return next;
        });
      }
    };

    const handleEmoticonToggled = (payload: { channel_id?: number }) => {
      if (payload?.channel_id) {
        requestMessages(payload.channel_id);
        if (activeThreadParent) {
          requestThreadMessages(activeThreadParent.id, payload.channel_id);
        }
        return;
      }
      requestMessages();
      if (activeThreadParent) {
        requestThreadMessages(activeThreadParent.id, activeThreadParent.channel_id);
      }
    };

    const handleMessageSend = (payload: ChannelMessage[] | { channel_id?: number; messages?: ChannelMessage[] }) => {
      const resolvedMessages = Array.isArray(payload) ? payload : payload?.messages ?? [];
      if (resolvedMessages.length > 0 && activeThreadParent) {
        const isThreadPayload = resolvedMessages.every(
          (item) => item.parent_id === activeThreadParent.id,
        );
        if (isThreadPayload) {
          setThreadMessagesByParent((prev) => ({
            ...prev,
            [activeThreadParent.id]: resolvedMessages,
          }));
          return;
        }
      }

      if (Array.isArray(payload)) {
        const channelId = payload[0]?.channel_id;
        if (!channelId) return;
        // Only update message list — unread counting is handled by SEND_MESSAGE (upsertIncomingMessage)
        setMessagesByChannel((prev) => ({ ...prev, [channelId]: payload }));
        // Request thread previews for all top-level messages
        if (socket) {
          for (const msg of payload) {
            if (!msg.parent_id) {
              socket.emit('MESSAGE_THREAD_PREVIEW_GET', { parent_id: msg.id, channel_id: channelId });
            }
          }
        }
        return;
      }

      const channelId = payload?.channel_id;
      const messages = payload?.messages ?? [];
      if (!channelId) return;
      setMessagesByChannel((prev) => ({ ...prev, [channelId]: messages }));
    };

    const handleThreadPreview = (preview: ThreadPreview) => {
      if (!preview?.parent_id) return;
      setThreadPreviewsByParent((prev) => ({ ...prev, [preview.parent_id]: preview }));
    };

    const handleBroadcastMessage = (payload: ChannelMessage) => {
      if (!payload?.channel_id || !payload?.id) return;
      upsertIncomingMessage(payload);
    };

    socket.on(EVENT.MESSAGE_CREATED, handleMessageCreated);
    socket.on(EVENT.MESSAGE_UPDATED, handleMessageUpdated);
    socket.on(EVENT.MESSAGE_DELETED, handleMessageDeleted);
    socket.on(EVENT.EMOTICON_TOGGLED, handleEmoticonToggled);
    socket.on(EVENT.MESSAGE_SEND, handleMessageSend);
    socket.on(EVENT.SEND_MESSAGE, handleBroadcastMessage);
    socket.on('MESSAGE_THREAD_PREVIEW', handleThreadPreview);
    socket.on('MENTION_NOTIFY', (data: { type: string; mention_type?: string; channel_id: number; message_id?: number; sender_id: number; sender_name?: string; channel_name?: string; is_dm?: boolean }) => {
      setMentionCount((c) => c + 1);
      const senderName = data.sender_name ?? 'Someone';
      const channelName = data.channel_name ?? 'unknown channel';
      // Build the deep-link URL: navigate to the channel and scroll to the specific message
      const isDM = data.is_dm ?? false;
      const targetUrl = data.channel_id
        ? `${chatPath(data.channel_id, isDM)}${data.message_id ? `?messageId=${data.message_id}` : ''}`
        : undefined;
      if (data.type === 'user') {
        fireDesktopNotification(`${senderName} mentioned you`, `in #${channelName}`, targetUrl);
      } else if (data.type === 'channel') {
        fireDesktopNotification(`New message in #${channelName}`, `${senderName}: @channel`, targetUrl);
      } else if (data.type === 'here') {
        fireDesktopNotification(`New message in #${channelName}`, `${senderName}: @here`, targetUrl);
      } else if (data.type === 'everyone') {
        fireDesktopNotification(`${senderName} notified @everyone`, `in #${channelName}`, targetUrl);
      }
    });
    socket.on('ERROR', (err: { event?: string; message?: string }) => {
      console.error('[socket error]', err);
    });

    socket.on('MEMBER_JOINED', (data: { channel_id: number; channel_name: string; user_id: number; user_name: string }) => {
      if (!data?.channel_id) return;
      const systemMessage: ChannelMessage = {
        id: Date.now() * -1, // negative id to avoid collision with real messages
        content: `joined new member ( ${data.user_name})#${data.channel_name}`,
        sender_id: data.user_id,
        channel_id: data.channel_id,
        parent_id: null,
        created_at: new Date().toISOString(),
        is_system: true,
      } as ChannelMessage & { is_system: boolean };
      setMessagesByChannel((prev) => ({
        ...prev,
        [data.channel_id]: [...(prev[data.channel_id] ?? []), systemMessage],
      }));
    });

    return () => {
      socket.off(EVENT.MESSAGE_CREATED, handleMessageCreated);
      socket.off(EVENT.MESSAGE_UPDATED, handleMessageUpdated);
      socket.off(EVENT.MESSAGE_DELETED, handleMessageDeleted);
      socket.off(EVENT.EMOTICON_TOGGLED, handleEmoticonToggled);
      socket.off(EVENT.MESSAGE_SEND, handleMessageSend);
      socket.off(EVENT.SEND_MESSAGE, handleBroadcastMessage);
      socket.off('MESSAGE_THREAD_PREVIEW', handleThreadPreview);
      socket.off('MENTION_NOTIFY');
      socket.off('ERROR');
      socket.off('MEMBER_JOINED');
    };
  }, [socket, activeThreadParent]);

  useEffect(() => {
    if (!currentChannel) return;
    requestMessages(currentChannel);
    clearUnread(currentChannel);
  }, [currentChannel, socket]);

  return (
    <MessageContext.Provider
      value={{
        messagesByChannel,
        threadMessagesByParent,
        threadPreviewsByParent,
        unreadByChannel,
        mentionCount,
        activeThreadParent,
        createMessage,
        createMessageWithFiles,
        editMessage,
        deleteMessage,
        toggleEmoticon,
        requestMessages,
        requestThreadMessages,
        requestThreadPreview,
        openThread,
        closeThread,
        clearUnread,
        clearMentions,
      }}
    >
      {children}
    </MessageContext.Provider>
  );
};
