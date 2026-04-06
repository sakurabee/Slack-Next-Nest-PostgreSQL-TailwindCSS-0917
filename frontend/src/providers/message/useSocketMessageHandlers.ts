"use client";

import { useEffect } from "react";
import { Socket } from "socket.io-client";
import { ChannelMessage, ThreadPreview } from "@/types/message";
import { EVENT } from "./message.events";
import { fireDesktopNotification } from "./message.notifications";
import { chatPath } from "@/lib/channelSlug";

type SetState<T> = React.Dispatch<React.SetStateAction<T>>;

export function useSocketMessageHandlers(
    socket: Socket | null,
    activeThreadParent: ChannelMessage | null,
    setMessagesByChannel: SetState<Record<number, ChannelMessage[]>>,
    setThreadMessagesByParent: SetState<Record<number, ChannelMessage[]>>,
    setThreadPreviewsByParent: SetState<Record<number, ThreadPreview>>,
    setUnreadByChannel: SetState<Record<number, number>>,
    setMentionCount: SetState<number>,
    upsertIncomingMessage: (msg: ChannelMessage) => void,
    requestMessages: (id?: number | null) => void,
    requestThreadMessages: (parentId: number, channelId?: number | null) => void,
) {
    useEffect(() => {
        if (!socket) return;
        const handlers = buildHandlers(socket, activeThreadParent, setMessagesByChannel, setThreadMessagesByParent, setThreadPreviewsByParent, setUnreadByChannel, setMentionCount, upsertIncomingMessage, requestMessages, requestThreadMessages);
        registerHandlers(socket, handlers);
        return () => unregisterHandlers(socket, handlers);
    }, [socket, activeThreadParent]);
}

function buildHandlers(socket: Socket, activeThreadParent: ChannelMessage | null, setMessagesByChannel: SetState<Record<number, ChannelMessage[]>>, setThreadMessagesByParent: SetState<Record<number, ChannelMessage[]>>, setThreadPreviewsByParent: SetState<Record<number, ThreadPreview>>, setUnreadByChannel: SetState<Record<number, number>>, setMentionCount: SetState<number>, upsertIncomingMessage: (msg: ChannelMessage) => void, requestMessages: (id?: number | null) => void, requestThreadMessages: (parentId: number, channelId?: number | null) => void) {
    const handleMessageCreated = (payload: { channel_id?: number; parent_id?: number | null }) => {
        if (payload?.channel_id) { requestMessages(payload.channel_id); if (payload.parent_id) requestThreadMessages(payload.parent_id, payload.channel_id); return; }
        requestMessages();
        if (activeThreadParent) requestThreadMessages(activeThreadParent.id, activeThreadParent.channel_id);
    };
    const handleMessageUpdated = (payload: { channel_id?: number }) => { if (payload?.channel_id) { requestMessages(payload.channel_id); return; } requestMessages(); };
    const handleMessageDeleted = (payload: { id: number; channel_id?: number }) => {
        const channelId = payload?.channel_id;
        if (!channelId) return;
        setMessagesByChannel((prev) => ({ ...prev, [channelId]: (prev[channelId] ?? []).filter((m) => m.id !== payload.id) }));
        setThreadMessagesByParent((prev) => { const next = { ...prev }; for (const pid of Object.keys(next)) next[Number(pid)] = next[Number(pid)].filter((m) => m.id !== payload.id); return next; });
    };
    const handleEmoticonToggled = (payload: { channel_id?: number }) => {
        if (payload?.channel_id) { requestMessages(payload.channel_id); if (activeThreadParent) requestThreadMessages(activeThreadParent.id, payload.channel_id); return; }
        requestMessages(); if (activeThreadParent) requestThreadMessages(activeThreadParent.id, activeThreadParent.channel_id);
    };
    const handleMessageSend = (payload: ChannelMessage[] | { channel_id?: number; messages?: ChannelMessage[] }) => {
        const resolved = Array.isArray(payload) ? payload : payload?.messages ?? [];
        if (resolved.length > 0 && activeThreadParent && resolved.every((item) => item.parent_id === activeThreadParent.id)) {
            setThreadMessagesByParent((prev) => ({ ...prev, [activeThreadParent.id]: resolved })); return;
        }
        if (Array.isArray(payload)) {
            const channelId = payload[0]?.channel_id; if (!channelId) return;
            setMessagesByChannel((prev) => ({ ...prev, [channelId]: payload }));
            for (const msg of payload) if (!msg.parent_id) socket.emit("MESSAGE_THREAD_PREVIEW_GET", { parent_id: msg.id, channel_id: channelId });
            return;
        }
        const channelId = (payload as any)?.channel_id; const messages = (payload as any)?.messages ?? [];
        if (!channelId) return; setMessagesByChannel((prev) => ({ ...prev, [channelId]: messages }));
    };
    const handleThreadPreview = (preview: ThreadPreview) => { if (!preview?.parent_id) return; setThreadPreviewsByParent((prev) => ({ ...prev, [preview.parent_id]: preview })); };
    const handleBroadcastMessage = (payload: ChannelMessage) => { if (!payload?.channel_id || !payload?.id) return; upsertIncomingMessage(payload); };
    const handleMentionNotify = (data: { type: string; channel_id: number; message_id?: number; sender_id: number; sender_name?: string; channel_name?: string; is_dm?: boolean }) => {
        setMentionCount((c) => c + 1);
        const senderName = data.sender_name ?? "Someone"; const channelName = data.channel_name ?? "unknown channel";
        const isDM = data.is_dm ?? false;
        const targetUrl = data.channel_id ? `${chatPath(data.channel_id, isDM)}${data.message_id ? `?messageId=${data.message_id}` : ""}` : undefined;
        if (data.type === "user") fireDesktopNotification(`${senderName} mentioned you`, `in #${channelName}`, targetUrl);
        else if (data.type === "channel") fireDesktopNotification(`New message in #${channelName}`, `${senderName}: @channel`, targetUrl);
        else if (data.type === "here") fireDesktopNotification(`New message in #${channelName}`, `${senderName}: @here`, targetUrl);
        else if (data.type === "everyone") fireDesktopNotification(`${senderName} notified @everyone`, `in #${channelName}`, targetUrl);
    };
    const handleMemberJoined = (data: { channel_id: number; channel_name: string; user_id: number; user_name: string }) => {
        if (!data?.channel_id) return;
        const systemMessage = { id: Date.now() * -1, content: `joined new member ( ${data.user_name})#${data.channel_name}`, sender_id: data.user_id, channel_id: data.channel_id, parent_id: null, created_at: new Date().toISOString(), is_system: true } as ChannelMessage & { is_system: boolean };
        setMessagesByChannel((prev) => ({ ...prev, [data.channel_id]: [...(prev[data.channel_id] ?? []), systemMessage] }));
    };
    return { handleMessageCreated, handleMessageUpdated, handleMessageDeleted, handleEmoticonToggled, handleMessageSend, handleThreadPreview, handleBroadcastMessage, handleMentionNotify, handleMemberJoined };
}

function registerHandlers(socket: Socket, h: ReturnType<typeof buildHandlers>) {
    socket.on(EVENT.MESSAGE_CREATED, h.handleMessageCreated);
    socket.on(EVENT.MESSAGE_UPDATED, h.handleMessageUpdated);
    socket.on(EVENT.MESSAGE_DELETED, h.handleMessageDeleted);
    socket.on(EVENT.EMOTICON_TOGGLED, h.handleEmoticonToggled);
    socket.on(EVENT.MESSAGE_SEND, h.handleMessageSend);
    socket.on(EVENT.SEND_MESSAGE, h.handleBroadcastMessage);
    socket.on("MESSAGE_THREAD_PREVIEW", h.handleThreadPreview);
    socket.on("MENTION_NOTIFY", h.handleMentionNotify);
    socket.on("ERROR", (err: any) => console.error("[socket error]", err));
    socket.on("MEMBER_JOINED", h.handleMemberJoined);
}

function unregisterHandlers(socket: Socket, h: ReturnType<typeof buildHandlers>) {
    socket.off(EVENT.MESSAGE_CREATED, h.handleMessageCreated);
    socket.off(EVENT.MESSAGE_UPDATED, h.handleMessageUpdated);
    socket.off(EVENT.MESSAGE_DELETED, h.handleMessageDeleted);
    socket.off(EVENT.EMOTICON_TOGGLED, h.handleEmoticonToggled);
    socket.off(EVENT.MESSAGE_SEND, h.handleMessageSend);
    socket.off(EVENT.SEND_MESSAGE, h.handleBroadcastMessage);
    socket.off("MESSAGE_THREAD_PREVIEW", h.handleThreadPreview);
    socket.off("MENTION_NOTIFY");
    socket.off("ERROR");
    socket.off("MEMBER_JOINED");
}
