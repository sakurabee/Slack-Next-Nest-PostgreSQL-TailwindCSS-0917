"use client";

import { Socket } from "socket.io-client";
import { getApiBaseUrl } from "@/config/publicBackend";
import { EVENT } from "./message.events";
import { MessageCreatePayload } from "@/types/message";

export function buildMessageActions(
    socket: Socket | null,
    senderId: number | null,
    currentChannel: number | null,
) {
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
        socket.emit("MESSAGE_THREAD_PREVIEW_GET", { parent_id: parentId, channel_id: channelId });
    };

    const createMessage = ({ content, parent_id = null, channel_id }: { content: string; parent_id?: number | null; channel_id?: number }) => {
        if (!socket || !senderId) return;
        const channelId = channel_id ?? currentChannel;
        if (!channelId) return;
        const payload: MessageCreatePayload = { content, sender_id: senderId, channel_id: channelId, parent_id };
        socket.emit(EVENT.MESSAGE_CREATE, payload);
    };

    const createMessageWithFiles = async ({ content, files, parent_id = null, channel_id }: { content: string; files: File[]; parent_id?: number | null; channel_id?: number }) => {
        if (!socket || !senderId) return;
        const channelId = channel_id ?? currentChannel;
        if (!channelId) return;
        let uploadedFiles: { path: string; originalName: string; mimetype: string }[] = [];
        if (files.length > 0) {
            const formData = new FormData();
            files.forEach((f) => formData.append("files", f));
            const token = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;
            const res = await fetch(`${getApiBaseUrl()}/messages/upload`, {
                method: "POST",
                headers: token ? { Authorization: `Bearer ${token}` } : {},
                body: formData,
            });
            if (res.ok) uploadedFiles = await res.json();
            else console.error("File upload failed:", res.status, await res.text());
        }
        socket.emit(EVENT.MESSAGE_CREATE, { content, sender_id: senderId, channel_id: channelId, parent_id, files: uploadedFiles });
    };

    const editMessage = ({ id, content, channel_id }: { id: number; content: string; channel_id?: number }) => {
        if (!socket) return;
        socket.emit(EVENT.MESSAGE_UPDATE, { id, content, channel_id: channel_id ?? currentChannel });
    };

    const deleteMessage = ({ id, channel_id }: { id: number; channel_id?: number }) => {
        if (!socket) return;
        socket.emit(EVENT.MESSAGE_DELETE, { id, channel_id: channel_id ?? currentChannel });
    };

    const toggleEmoticon = ({ message_id, code, channel_id }: { message_id: number; code: number; channel_id?: number }) => {
        if (!socket || !senderId) return;
        const ch = channel_id ?? currentChannel;
        socket.emit(EVENT.EMOTICON_TOGGLE, { message_id, code, creator_id: senderId, ...(ch != null ? { channel_id: ch } : {}) });
    };

    return { requestMessages, requestThreadMessages, requestThreadPreview, createMessage, createMessageWithFiles, editMessage, deleteMessage, toggleEmoticon };
}
