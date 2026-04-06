"use client";

import { useState, useRef, useContext, useEffect, useCallback } from "react";
import { MessageContext } from "@/providers/messageProvider";
import MentionPicker, { MentionUser, MentionPickerHandle } from "./MentionPicker";
import { useSocket } from "@/providers/socketProvider";
import { useChannel } from "@/hooks/useChannel";
import { emoticonCatalog, emoticonImagePath } from "@/temp/emoticonCatalog";
import { serializeContent, insertNodeAtCaret } from "./MessageInput/editorUtils";
import { FormattingToolbar } from "./MessageInput/FormattingToolbar";
import { BottomActionBar } from "./MessageInput/BottomActionBar";

const emoticonByCode = new Map(emoticonCatalog.map((e) => [e.code, e]));

type MessageInputProps = {
  placeholder?: string;
  onSend?: (message: string, files?: File[]) => void;
  parentId?: number | null;
  channelId?: number | null;
};

export default function MessageInput({ placeholder = "Message #channel", onSend, parentId = null, channelId = null }: MessageInputProps) {
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [mentionQuery, setMentionQuery] = useState<string | null>(null);
  const [mentionActiveIndex, setMentionActiveIndex] = useState(0);
  const [channelMembers, setChannelMembers] = useState<MentionUser[]>([]);
  const [isEmpty, setIsEmpty] = useState(true);
  const [showToolbar, setShowToolbar] = useState(true);
  const [isEditorFocused, setIsEditorFocused] = useState(false);
  const editorRef = useRef<HTMLDivElement | null>(null);
  const savedRangeRef = useRef<Range | null>(null);
  const mentionPickerRef = useRef<MentionPickerHandle | null>(null);
  const messageContext = useContext(MessageContext);
  const { socket } = useSocket();
  const { currentChannel } = useChannel();

  useEffect(() => { setMentionActiveIndex(0); }, [mentionQuery]);
  useEffect(() => {
    if (!socket || !currentChannel) return;
    socket.emit("CHANNEL_MEMBERS_GET", { channel_id: currentChannel });
    const handler = (data: { channel_id: number; members: MentionUser[] }) => { if (data.channel_id === currentChannel) setChannelMembers(data.members); };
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
    setIsEmpty(text.trim() === "" && el.innerHTML === "" || el.innerHTML === "<br>");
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

  const sendMessage = () => {
    const text = getPlainText().replace(/\u200B/g, "").trim();
    if (!text && attachedFiles.length === 0) return;
    const content = getPlainText().replace(/\u200B/g, "");
    if (onSend) onSend(content, attachedFiles);
    else if (attachedFiles.length > 0) messageContext?.createMessageWithFiles({ content, files: attachedFiles, parent_id: parentId, channel_id: channelId ?? undefined });
    else messageContext?.createMessage({ content, parent_id: parentId, channel_id: channelId ?? undefined });
    if (editorRef.current) editorRef.current.innerHTML = "";
    setAttachedFiles([]); setMentionQuery(null); setIsEmpty(true); savedRangeRef.current = null;
  };

  const canSend = !isEmpty || attachedFiles.length > 0;

  return (
    <div className="px-5 pb-6">
      <div className="w-full border border-[#E2E2E2] rounded-lg bg-[var(--background)] text-[var(--foreground)] transition-colors focus-within:border-gray-400">
        {showToolbar && <FormattingToolbar isEditorFocused={isEditorFocused} />}
        {attachedFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 px-3 pt-2">
            {attachedFiles.map((file, i) => (
              <div key={i} className="flex items-center gap-1 bg-[#f8f8f8] border border-gray-300 rounded px-2 py-1 text-xs text-[#1d1c1d]">
                <span className="max-w-30 truncate">{file.name}</span>
                <button onClick={() => setAttachedFiles((p) => p.filter((_, j) => j !== i))} className="text-gray-400 hover:text-gray-700 ml-1" aria-label="Remove file">×</button>
              </div>
            ))}
          </div>
        )}
        <div className="relative px-3 py-2">
          {mentionQuery !== null && <MentionPicker ref={mentionPickerRef} query={mentionQuery} users={channelMembers} onSelect={handleMentionSelect} onClose={() => setMentionQuery(null)} activeIndex={mentionActiveIndex} />}
          {isEmpty && <span className="absolute top-2 left-3 text-[15px] text-gray-400 pointer-events-none select-none">{placeholder}</span>}
          <div ref={editorRef} contentEditable suppressContentEditableWarning onInput={handleInput} onSelect={saveSelection} onKeyUp={saveSelection} onMouseUp={saveSelection} onFocus={() => setIsEditorFocused(true)} onBlur={() => setIsEditorFocused(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") { setMentionQuery(null); return; }
              if (mentionQuery !== null && mentionPickerRef.current) {
                const count = mentionPickerRef.current.itemCount();
                if (e.key === "ArrowDown") { e.preventDefault(); setMentionActiveIndex((i) => (i + 1) % count); return; }
                if (e.key === "ArrowUp") { e.preventDefault(); setMentionActiveIndex((i) => (i - 1 + count) % count); return; }
                if (e.key === "Enter") { e.preventDefault(); mentionPickerRef.current.selectAt(mentionActiveIndex); return; }
              }
              if (e.key === "Enter" && !e.shiftKey && mentionQuery === null) { e.preventDefault(); sendMessage(); }
            }}
            className="w-full min-h-6 max-h-50 overflow-y-auto outline-none text-[15px] leading-6 whitespace-pre-wrap wrap-break-word"
            style={{ caretColor: "auto" }}
          />
        </div>
        <BottomActionBar canSend={canSend} onSend={sendMessage} onToggleToolbar={() => setShowToolbar((v) => !v)} onEmojiInsert={handleEmojiInsert} onMentionOpen={openMentionPicker} onFileAttach={(f) => setAttachedFiles((p) => [...p, f])} saveSelection={saveSelection} />
      </div>
    </div>
  );
}
