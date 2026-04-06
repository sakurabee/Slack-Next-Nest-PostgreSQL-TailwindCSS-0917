"use client";

import { useState, useRef, useCallback, useEffect, useImperativeHandle } from "react";
import { MentionUser, MentionPickerHandle } from "../MentionPicker";
import { useSocket } from "@/providers/socketProvider";
import { useChannel } from "@/hooks/useChannel";
import { emoticonCatalog, emoticonImagePath } from "@/temp/emoticonCatalog";
import { serializeContent, insertNodeAtCaret } from "../MessageInput/editorUtils";
import { saveSelection, restoreSelection, applyMentionSelect, openMentionPickerInEditor } from "./selectionUtils";

const emoticonByCode = new Map(emoticonCatalog.map((e) => [e.code, e]));

export type ForwardNoteEditorHandle = { getValue: () => string; clear: () => void };

export function useForwardEditor(
    ref: React.ForwardedRef<ForwardNoteEditorHandle>,
    initialValue: string,
    onChange?: (value: string) => void,
) {
    const [mentionQuery, setMentionQuery] = useState<string | null>(null);
    const [mentionActiveIndex, setMentionActiveIndex] = useState(0);
    const [channelMembers, setChannelMembers] = useState<MentionUser[]>([]);
    const [emojiOpen, setEmojiOpen] = useState(false);
    const [isEmpty, setIsEmpty] = useState(!initialValue);

    const editorRef = useRef<HTMLDivElement | null>(null);
    const savedRangeRef = useRef<Range | null>(null);
    const mentionPickerRef = useRef<MentionPickerHandle | null>(null);
    const { socket } = useSocket();
    const { currentChannel } = useChannel();

    const save = () => saveSelection(savedRangeRef);
    const restore = () => restoreSelection(editorRef, savedRangeRef);

    useEffect(() => {
        if (editorRef.current && initialValue) { editorRef.current.innerText = initialValue; setIsEmpty(false); }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => { setMentionActiveIndex(0); }, [mentionQuery]);

    useEffect(() => {
        if (!socket || !currentChannel) return;
        socket.emit("CHANNEL_MEMBERS_GET", { channel_id: currentChannel });
        const handler = (data: { channel_id: number; members: MentionUser[] }) => {
            if (data.channel_id === currentChannel) setChannelMembers(data.members);
        };
        socket.on("CHANNEL_MEMBERS", handler);
        return () => { socket.off("CHANNEL_MEMBERS", handler); };
    }, [socket, currentChannel]);

    useImperativeHandle(ref, () => ({
        getValue: () => editorRef.current ? serializeContent(editorRef.current).replace(/\u200B/g, "") : "",
        clear: () => { if (editorRef.current) editorRef.current.innerHTML = ""; setIsEmpty(true); setMentionQuery(null); setEmojiOpen(false); },
    }));

    const handleInput = () => {
        const el = editorRef.current;
        if (!el) return;
        const text = serializeContent(el);
        setIsEmpty((text.trim() === "" && el.innerHTML === "") || el.innerHTML === "<br>");
        onChange?.(text.replace(/\u200B/g, ""));
        save();
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0) {
            const range = sel.getRangeAt(0);
            const node = range.startContainer;
            if (node.nodeType === Node.TEXT_NODE) {
                const before = (node.textContent ?? "").slice(0, range.startOffset);
                const atMatch = before.match(/@(\w*)$/);
                const newQuery = atMatch ? atMatch[1] : null;
                if (newQuery !== mentionQuery) setMentionActiveIndex(0);
                setMentionQuery(newQuery);
            } else setMentionQuery(null);
        }
    };

    const handleEmojiInsert = useCallback((shortcode: string) => {
        const code = shortcode.slice(1, -1);
        const entry = emoticonByCode.get(code);
        setEmojiOpen(false);
        restore();
        const el = editorRef.current;
        if (entry) {
            const img = document.createElement("img");
            img.src = emoticonImagePath(entry); img.alt = shortcode; img.title = entry.title;
            img.className = "inline-block w-5 h-5 align-middle mx-0.5 pointer-events-none";
            img.setAttribute("data-emoji", code);
            insertNodeAtCaret(img, el);
            insertNodeAtCaret(document.createTextNode("\u200B"), el);
        } else insertNodeAtCaret(document.createTextNode(shortcode + " "), el);
        save(); setIsEmpty(false); editorRef.current?.focus();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleMentionSelect = useCallback((mention: string) => {
        applyMentionSelect(mention, editorRef, savedRangeRef, restore, save);
        setMentionQuery(null); setMentionActiveIndex(0); setIsEmpty(false); editorRef.current?.focus();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const openMentionPicker = () => {
        restore();
        openMentionPickerInEditor(editorRef, save, setMentionQuery, setIsEmpty);
    };

    return {
        editorRef, mentionPickerRef, isEmpty, mentionQuery, mentionActiveIndex,
        channelMembers, emojiOpen, setEmojiOpen, setMentionQuery, setMentionActiveIndex,
        saveSelection: save, handleInput, handleEmojiInsert, handleMentionSelect, openMentionPicker,
    };
}
