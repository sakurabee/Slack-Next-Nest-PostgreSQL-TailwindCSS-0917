"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { MentionUser } from "../MentionPicker";
import { useSocket } from "@/providers/socketProvider";
import { useChannel } from "@/hooks/useChannel";
import { serializeContent, insertNodeAtCaret } from "./editorUtils";
import { emoticonCatalog, emoticonImagePath } from "@/temp/emoticonCatalog";

const emoticonByCode = new Map(emoticonCatalog.map((e) => [e.code, e]));

export function useEditorState() {
    const [mentionQuery, setMentionQuery] = useState<string | null>(null);
    const [mentionActiveIndex, setMentionActiveIndex] = useState(0);
    const [channelMembers, setChannelMembers] = useState<MentionUser[]>([]);
    const [isEmpty, setIsEmpty] = useState(true);
    const editorRef = useRef<HTMLDivElement | null>(null);
    const savedRangeRef = useRef<Range | null>(null);
    const { socket } = useSocket();
    const { currentChannel } = useChannel();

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

    const saveSelection = () => {
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0) savedRangeRef.current = sel.getRangeAt(0).cloneRange();
    };

    const restoreSelection = () => {
        const el = editorRef.current;
        if (!el) return;
        el.focus();
        const sel = window.getSelection();
        if (!sel) return;
        if (savedRangeRef.current) { sel.removeAllRanges(); sel.addRange(savedRangeRef.current); }
        else { const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); sel.removeAllRanges(); sel.addRange(r); }
    };

    const getPlainText = () => editorRef.current ? serializeContent(editorRef.current) : "";

    const handleInput = () => {
        const el = editorRef.current;
        if (!el) return;
        const text = serializeContent(el);
        setIsEmpty((text.trim() === "" && el.innerHTML === "") || el.innerHTML === "<br>");
        saveSelection();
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
        restoreSelection();
        const el = editorRef.current;
        if (entry) {
            const img = document.createElement("img");
            img.src = emoticonImagePath(entry); img.alt = shortcode; img.title = entry.title;
            img.className = "inline-block w-5 h-5 align-middle mx-0.5 pointer-events-none";
            img.setAttribute("data-emoji", code);
            insertNodeAtCaret(img, el);
            insertNodeAtCaret(document.createTextNode("\u200B"), el);
        } else insertNodeAtCaret(document.createTextNode(shortcode + " "), el);
        saveSelection(); setIsEmpty(false); editorRef.current?.focus();
    }, []);

    const handleMentionSelect = useCallback((mention: string) => {
        restoreSelection();
        const sel = window.getSelection();
        const el = editorRef.current;
        if (sel && sel.rangeCount > 0) {
            const range = sel.getRangeAt(0);
            const node = range.startContainer;
            if (node.nodeType === Node.TEXT_NODE) {
                const text = node.textContent ?? "";
                const before = text.slice(0, range.startOffset);
                const atMatch = before.match(/@(\w*)$/);
                if (atMatch) {
                    const replaced = before.slice(0, atMatch.index) + mention + " ";
                    node.textContent = replaced + text.slice(range.startOffset);
                    const r = document.createRange(); r.setStart(node, replaced.length); r.collapse(true);
                    sel.removeAllRanges(); sel.addRange(r); savedRangeRef.current = r.cloneRange();
                }
            } else if (el) {
                const textNode = document.createTextNode(mention + " ");
                el.appendChild(textNode);
                const r = document.createRange(); r.setStart(textNode, textNode.length); r.collapse(true);
                sel.removeAllRanges(); sel.addRange(r); savedRangeRef.current = r.cloneRange();
            }
        }
        saveSelection(); setMentionQuery(null); setMentionActiveIndex(0); setIsEmpty(false); editorRef.current?.focus();
    }, []);

    const openMentionPicker = () => {
        restoreSelection();
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0) {
            const range = sel.getRangeAt(0);
            const node = range.startContainer;
            if (node.nodeType !== Node.TEXT_NODE || !(node.textContent ?? "").slice(0, range.startOffset).match(/@+$/)) {
                insertNodeAtCaret(document.createTextNode("@"), editorRef.current);
                saveSelection();
            }
        }
        setMentionQuery(""); setIsEmpty(false);
    };

    const clearEditor = () => {
        if (editorRef.current) editorRef.current.innerHTML = "";
        setMentionQuery(null); setIsEmpty(true); savedRangeRef.current = null;
    };

    return {
        editorRef, isEmpty, mentionQuery, mentionActiveIndex, channelMembers,
        setMentionActiveIndex, setMentionQuery,
        saveSelection, getPlainText, handleInput,
        handleEmojiInsert, handleMentionSelect, openMentionPicker, clearEditor,
    };
}
