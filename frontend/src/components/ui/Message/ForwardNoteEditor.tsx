"use client";

/**
 * A stripped-down message editor for use inside the Forward modal.
 * Reuses all the MessageInput internals (formatting toolbar, emoji, mention, Aa)
 * but has no send button and exposes its content via an onChange callback.
 */

import { useState, useRef, useEffect, useCallback, forwardRef, useImperativeHandle } from "react";
import MentionPicker, { MentionUser, MentionPickerHandle } from "./MentionPicker";
import EmoticonSelector from "@/components/ui/Emoticon/EmoticonSelector";
import { useSocket } from "@/providers/socketProvider";
import { useChannel } from "@/hooks/useChannel";
import { Tooltip } from "../Tooltip";
import { emoticonCatalog, emoticonImagePath } from "@/temp/emoticonCatalog";

const emoticonByCode = new Map(emoticonCatalog.map((e) => [e.code, e]));

function serializeContent(el: HTMLElement): string {
    let text = "";
    el.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) text += node.textContent ?? "";
        else if (node.nodeName === "IMG") text += (node as HTMLImageElement).alt ?? "";
        else if (node.nodeName === "BR") text += "\n";
        else if (node.nodeType === Node.ELEMENT_NODE) text += serializeContent(node as HTMLElement);
    });
    return text;
}

function insertNodeAtCaret(node: Node, editorEl?: HTMLElement | null) {
    const sel = window.getSelection();
    if (!sel) return;
    if (sel.rangeCount > 0 && editorEl) {
        const range = sel.getRangeAt(0);
        if (editorEl.contains(range.commonAncestorContainer)) {
            range.deleteContents();
            range.insertNode(node);
            range.setStartAfter(node);
            range.setEndAfter(node);
            sel.removeAllRanges();
            sel.addRange(range);
            return;
        }
    }
    if (editorEl) {
        editorEl.appendChild(node);
        const range = document.createRange();
        range.setStartAfter(node);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
    }
}

type ToolbarItem = { icon: string; alt: string } | "divider";

const topToolbar: ToolbarItem[] = [
    { icon: "/images/MessageInput/bold.svg", alt: "Bold" },
    { icon: "/images/MessageInput/italic.svg", alt: "Italic" },
    { icon: "/images/MessageInput/underline.svg", alt: "Underline" },
    { icon: "/images/MessageInput/crossword.svg", alt: "Strike" },
    "divider",
    { icon: "/images/MessageInput/link.svg", alt: "Link" },
    { icon: "/images/MessageInput/orderedlist.svg", alt: "Ordered list" },
    { icon: "/images/MessageInput/bulletedlist.svg", alt: "Bulleted list" },
    "divider",
    { icon: "/images/MessageInput/blockquote.svg", alt: "Quote" },
    { icon: "/images/MessageInput/code.svg", alt: "Code" },
    { icon: "/images/MessageInput/codeblock.svg", alt: "Code block" },
];

export type ForwardNoteEditorHandle = {
    getValue: () => string;
    clear: () => void;
};

type Props = {
    placeholder?: string;
    onChange?: (value: string) => void;
    /** Initial value — set once on mount */
    initialValue?: string;
};

const ForwardNoteEditor = forwardRef<ForwardNoteEditorHandle, Props>(
    ({ placeholder = "Add a message, if you'd like.", onChange, initialValue = "" }, ref) => {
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

        // Set initial value once
        useEffect(() => {
            if (editorRef.current && initialValue) {
                editorRef.current.innerText = initialValue;
                setIsEmpty(false);
            }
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
            clear: () => {
                if (editorRef.current) editorRef.current.innerHTML = "";
                setIsEmpty(true);
                setMentionQuery(null);
                setEmojiOpen(false);
            },
        }));

        function saveSelection() {
            const sel = window.getSelection();
            if (sel && sel.rangeCount > 0) savedRangeRef.current = sel.getRangeAt(0).cloneRange();
        }

        function restoreSelection() {
            const el = editorRef.current;
            if (!el) return;
            el.focus();
            const sel = window.getSelection();
            if (!sel) return;
            if (savedRangeRef.current) {
                sel.removeAllRanges();
                sel.addRange(savedRangeRef.current);
            } else {
                const range = document.createRange();
                range.selectNodeContents(el);
                range.collapse(false);
                sel.removeAllRanges();
                sel.addRange(range);
            }
        }

        function handleInput() {
            const el = editorRef.current;
            if (!el) return;
            const text = serializeContent(el);
            const empty = (text.trim() === "" && el.innerHTML === "") || el.innerHTML === "<br>";
            setIsEmpty(empty);
            onChange?.(text.replace(/\u200B/g, ""));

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
                } else {
                    setMentionQuery(null);
                }
            }
        }

        const handleEmojiInsert = useCallback((shortcode: string) => {
            const code = shortcode.slice(1, -1);
            const entry = emoticonByCode.get(code);
            setEmojiOpen(false);
            restoreSelection();
            const el = editorRef.current;
            if (entry) {
                const img = document.createElement("img");
                img.src = emoticonImagePath(entry);
                img.alt = shortcode;
                img.title = entry.title;
                img.className = "inline-block w-5 h-5 align-middle mx-0.5 pointer-events-none";
                img.setAttribute("data-emoji", code);
                insertNodeAtCaret(img, el);
                insertNodeAtCaret(document.createTextNode("\u200B"), el);
            } else {
                insertNodeAtCaret(document.createTextNode(shortcode + " "), el);
            }
            saveSelection();
            setIsEmpty(false);
            editorRef.current?.focus();
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

        const handleMentionSelect = useCallback((mention: string) => {
            restoreSelection();
            const sel = window.getSelection();
            const el = editorRef.current;

            function replaceTrailingAt(node: Text, offset: number): boolean {
                const text = node.textContent ?? "";
                const before = text.slice(0, offset);
                const after = text.slice(offset);
                const atMatch = before.match(/@(\w*)$/);
                if (!atMatch) return false;
                const replaced = before.slice(0, atMatch.index) + mention + " ";
                node.textContent = replaced + after;
                const newRange = document.createRange();
                newRange.setStart(node, replaced.length);
                newRange.collapse(true);
                sel!.removeAllRanges();
                sel!.addRange(newRange);
                savedRangeRef.current = newRange.cloneRange();
                return true;
            }

            if (sel && sel.rangeCount > 0) {
                const range = sel.getRangeAt(0);
                const node = range.startContainer;
                if (node.nodeType === Node.TEXT_NODE) {
                    replaceTrailingAt(node as Text, range.startOffset);
                } else if (el) {
                    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                    let lastTextNode: Text | null = null;
                    let n: Node | null;
                    while ((n = walker.nextNode())) lastTextNode = n as Text;
                    if (lastTextNode) replaceTrailingAt(lastTextNode, lastTextNode.length);
                    else {
                        const textNode = document.createTextNode(mention + " ");
                        el.appendChild(textNode);
                        const newRange = document.createRange();
                        newRange.setStart(textNode, textNode.length);
                        newRange.collapse(true);
                        sel.removeAllRanges();
                        sel.addRange(newRange);
                        savedRangeRef.current = newRange.cloneRange();
                    }
                }
            }
            saveSelection();
            setMentionQuery(null);
            setMentionActiveIndex(0);
            setIsEmpty(false);
            editorRef.current?.focus();
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

        function openMentionPicker() {
            restoreSelection();
            const sel = window.getSelection();
            if (sel && sel.rangeCount > 0) {
                const range = sel.getRangeAt(0);
                const node = range.startContainer;
                if (node.nodeType === Node.TEXT_NODE) {
                    const before = (node.textContent ?? "").slice(0, range.startOffset);
                    if (!before.endsWith("@")) { insertNodeAtCaret(document.createTextNode("@"), editorRef.current); saveSelection(); }
                } else { insertNodeAtCaret(document.createTextNode("@"), editorRef.current); saveSelection(); }
            } else { insertNodeAtCaret(document.createTextNode("@"), editorRef.current); saveSelection(); }
            setMentionQuery("");
            setIsEmpty(false);
        }

        return (
            <div className="border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#1264a3] focus-within:border-[#1264a3] transition">
                {/* Formatting toolbar */}
                <div className="flex items-center gap-2 px-3 h-9 bg-gray-50 border-b border-gray-200 rounded-t-lg">
                    {topToolbar.map((item, i) => {
                        if (item === "divider") return <span key={i} className="text-gray-300 text-lg select-none">|</span>;
                        return (
                            <Tooltip key={i} text={item.alt}>
                                <button type="button" className="w-4 h-4 flex items-center justify-center hover:opacity-70 shrink-0">
                                    <img src={item.icon} alt={item.alt} className="w-full h-full opacity-40 cursor-pointer hover:opacity-90 object-contain" />
                                </button>
                            </Tooltip>
                        );
                    })}
                </div>

                {/* Editor area */}
                <div className="relative px-3 py-2 min-h-[72px]">
                    {mentionQuery !== null && (
                        <MentionPicker
                            ref={mentionPickerRef}
                            query={mentionQuery}
                            users={channelMembers}
                            onSelect={handleMentionSelect}
                            onClose={() => setMentionQuery(null)}
                            activeIndex={mentionActiveIndex}
                        />
                    )}
                    {isEmpty && (
                        <span className="absolute top-2 left-3 text-sm text-gray-400 pointer-events-none select-none">
                            {placeholder}
                        </span>
                    )}
                    <div
                        ref={editorRef}
                        contentEditable
                        suppressContentEditableWarning
                        onInput={handleInput}
                        onSelect={saveSelection}
                        onKeyUp={saveSelection}
                        onMouseUp={saveSelection}
                        onKeyDown={(e) => {
                            if (e.key === "Escape") { setMentionQuery(null); setEmojiOpen(false); return; }
                            if (mentionQuery !== null && mentionPickerRef.current) {
                                const count = mentionPickerRef.current.itemCount();
                                if (e.key === "ArrowDown") { e.preventDefault(); setMentionActiveIndex((i) => (i + 1) % count); return; }
                                if (e.key === "ArrowUp") { e.preventDefault(); setMentionActiveIndex((i) => (i - 1 + count) % count); return; }
                                if (e.key === "Enter") { e.preventDefault(); mentionPickerRef.current.selectAt(mentionActiveIndex); return; }
                            }
                            // Shift+Enter = newline, Enter alone = do nothing (send is via button)
                        }}
                        className="w-full min-h-[48px] max-h-[160px] overflow-y-auto outline-none text-sm leading-6 whitespace-pre-wrap break-words"
                        style={{ caretColor: "auto" }}
                    />
                </div>

                {/* Bottom action bar */}
                <div className="relative flex items-center px-3 py-1.5 border-t border-gray-100 bg-white">
                    {emojiOpen && (
                        <div className="absolute bottom-full left-0 mb-2 z-50">
                            <EmoticonSelector onInsert={handleEmojiInsert} onSelected={() => setEmojiOpen(false)} />
                        </div>
                    )}
                    <div className="flex items-center gap-1">
                        <Tooltip text="Text formatting">
                            <button type="button" className="flex items-center justify-center w-7 h-7 rounded hover:bg-gray-100 text-gray-500">
                                <img src="/images/MessageInput/Aa.svg" alt="Aa" className="w-4 h-4" />
                            </button>
                        </Tooltip>
                        <Tooltip text="Emoji">
                            <button type="button"
                                onMouseDown={(e) => { e.preventDefault(); saveSelection(); setEmojiOpen((o) => !o); }}
                                className={`flex items-center justify-center w-7 h-7 rounded transition-colors ${emojiOpen ? "bg-gray-200" : "hover:bg-gray-100"}`}>
                                <img src="/images/MessageInput/smile.svg" alt="Emoji" className="w-4 h-4" />
                            </button>
                        </Tooltip>
                        <Tooltip text="Mention someone">
                            <button type="button"
                                onMouseDown={(e) => { e.preventDefault(); saveSelection(); openMentionPicker(); }}
                                className="flex items-center justify-center w-7 h-7 rounded hover:bg-gray-100 text-gray-500">
                                <img src="/images/MessageInput/LuAtSign.svg" alt="@" className="w-4 h-4" />
                            </button>
                        </Tooltip>
                    </div>
                </div>
            </div>
        );
    }
);

ForwardNoteEditor.displayName = "ForwardNoteEditor";
export default ForwardNoteEditor;
