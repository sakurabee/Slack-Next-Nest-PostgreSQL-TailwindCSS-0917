"use client";

import { useState, useRef, useContext, useEffect, useCallback } from "react";
import { MessageContext } from "@/providers/messageProvider";
import Attach from "./Attach";
import MentionPicker, { MentionUser, MentionPickerHandle } from "./MentionPicker";
import EmoticonSelector from "@/components/ui/Emoticon/EmoticonSelector";
import { useSocket } from "@/providers/socketProvider";
import { useChannel } from "@/hooks/useChannel";
import { Tooltip } from "../Tooltip";
import { emoticonCatalog, emoticonImagePath } from "@/temp/emoticonCatalog";

/* ── emoji lookup ── */
const emoticonByCode = new Map(emoticonCatalog.map((e) => [e.code, e]));

/* ── serialize contentEditable innerHTML → plain text with :code: shortcodes ── */
function serializeContent(el: HTMLElement): string {
  let text = "";
  el.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      text += node.textContent ?? "";
    } else if (node.nodeName === "IMG") {
      text += (node as HTMLImageElement).alt ?? "";
    } else if (node.nodeName === "BR") {
      text += "\n";
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      text += serializeContent(node as HTMLElement);
    }
  });
  return text;
}

/* ── insert a DOM node at the current caret position ── */
function insertNodeAtCaret(node: Node, editorEl?: HTMLElement | null) {
  const sel = window.getSelection();
  if (!sel) return;

  if (sel.rangeCount > 0 && editorEl) {
    const range = sel.getRangeAt(0);
    const container = range.commonAncestorContainer;
    if (editorEl.contains(container)) {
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

/* ── types ── */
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

type MessageInputProps = {
  placeholder?: string;
  onSend?: (message: string, files?: File[]) => void;
  parentId?: number | null;
  channelId?: number | null;
};

export default function MessageInput({
  placeholder = "Message #channel",
  onSend,
  parentId = null,
  channelId = null,
}: MessageInputProps) {
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [mentionQuery, setMentionQuery] = useState<string | null>(null);
  const [mentionActiveIndex, setMentionActiveIndex] = useState(0);
  const [channelMembers, setChannelMembers] = useState<MentionUser[]>([]);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [isEmpty, setIsEmpty] = useState(true);
  const [showToolbar, setShowToolbar] = useState(true);
  const [isEditorFocused, setIsEditorFocused] = useState(false); // NEW: track editor focus state

  const editorRef = useRef<HTMLDivElement | null>(null);
  const savedRangeRef = useRef<Range | null>(null);
  const mentionPickerRef = useRef<MentionPickerHandle | null>(null);
  const messageContext = useContext(MessageContext);
  const { socket } = useSocket();
  const { currentChannel } = useChannel();

  /* ── reset active index when mention query changes ── */
  useEffect(() => {
    setMentionActiveIndex(0);
  }, [mentionQuery]);
  useEffect(() => {
    if (!socket || !currentChannel) return;
    socket.emit("CHANNEL_MEMBERS_GET", { channel_id: currentChannel });
    const handler = (data: { channel_id: number; members: MentionUser[] }) => {
      if (data.channel_id === currentChannel) setChannelMembers(data.members);
    };
    socket.on("CHANNEL_MEMBERS", handler);
    return () => { socket.off("CHANNEL_MEMBERS", handler); };
  }, [socket, currentChannel]);

  /* ── save caret so buttons can restore it ── */
  function saveSelection() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      savedRangeRef.current = sel.getRangeAt(0).cloneRange();
    }
  }

  /* ── restore saved caret into editor ── */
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

  /* ── read plain text from editor ── */
  function getPlainText(): string {
    return editorRef.current ? serializeContent(editorRef.current) : "";
  }

  /* ── handle typing in the editor ── */
  function handleInput() {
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
      } else {
        setMentionQuery(null);
      }
    }
  }

  /* ── insert emoji image at caret ── */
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
  }, []);

  /* ── insert @mention text at caret ── */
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
      } else {
        let replaced = false;
        if (el) {
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          let lastTextNode: Text | null = null;
          let n: Node | null;
          while ((n = walker.nextNode())) lastTextNode = n as Text;

          if (lastTextNode) {
            replaced = replaceTrailingAt(lastTextNode, lastTextNode.length);
          }
        }

        if (!replaced && el) {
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
  }, []);

  /* ── @ button ── */
  function openMentionPicker() {
    restoreSelection();
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      const node = range.startContainer;

      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent ?? "";
        const offset = range.startOffset;
        const before = text.slice(0, offset);
        const match = before.match(/@+$/);
        if (!match) {
          insertNodeAtCaret(document.createTextNode(""), editorRef.current);
          saveSelection();
        }
      } else {
        const prevNode = range.startContainer.childNodes[range.startOffset - 1];
        if (!(prevNode?.textContent?.match(/$/))) {
          insertNodeAtCaret(document.createTextNode("@"), editorRef.current);
          saveSelection();
        }
      }
    }

    setMentionQuery("");
    setIsEmpty(false);
  }

  /* ── send ── */
  function sendMessage() {
    const text = getPlainText().replace(/\u200B/g, "").trim();
    if (!text && attachedFiles.length === 0) return;

    const content = getPlainText().replace(/\u200B/g, "");
    if (onSend) {
      onSend(content, attachedFiles);
    } else if (attachedFiles.length > 0) {
      messageContext?.createMessageWithFiles({ content, files: attachedFiles, parent_id: parentId, channel_id: channelId ?? undefined });
    } else {
      messageContext?.createMessage({ content, parent_id: parentId, channel_id: channelId ?? undefined });
    }

    if (editorRef.current) editorRef.current.innerHTML = "";
    setAttachedFiles([]);
    setMentionQuery(null);
    setEmojiOpen(false);
    setIsEmpty(true);
    savedRangeRef.current = null;
  }
  const [isHovered, setIsHovered] = useState(false);

  const canSend = !isEmpty || attachedFiles.length > 0;

  // Toggle toolbar function
  const toggleToolbar = () => {
    setShowToolbar(!showToolbar);
  };

  // NEW: Handle editor focus and blur
  const handleEditorFocus = () => {
    setIsEditorFocused(true);
  };

  const handleEditorBlur = () => {
    setIsEditorFocused(false);
  };

  return (
    <div className="px-5 pb-6 ">
      <div className="w-full border border-[#E2E2E2] rounded-lg bg-[var(--background)] text-[var(--foreground)] transition-colors focus-within:border-gray-400">

        {/* Top formatting toolbar - CONDITIONALLY RENDERED WITH DYNAMIC OPACITY */}
        {showToolbar && (
          <div className="flex items-center gap-3 px-3 bg-[#F8F8F8] rounded-t-lg pt-2 pb-1 transition-all duration-200">
            {topToolbar.map((item, i) => {
              if (item === "divider") {
                return <span key={i} className="text-gray-300 text-xl select-none">|</span>;
              }

              return (
                <Tooltip key={i} text={item.alt}>
                  <button className="w-4.5 h-4.5 flex items-center justify-center hover:opacity-70 shrink-0">
                    <img 
                      src={item.icon} 
                      alt={item.alt} 
                      className={`w-full h-full cursor-pointer object-contain transition-all duration-200 ${
                        isEditorFocused 
                          ? "opacity-70 brightness-75" 
                          : "opacity-30 hover:opacity-90"
                      }`} 
                    />
                  </button>
                </Tooltip>
              );
            })}
          </div>
        )}

        {/* Attached files */}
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

        {/* Editor area */}
        <div className="relative px-3 py-2">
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

          {/* Placeholder */}
          {isEmpty && (
            <span className="absolute top-2 left-3 text-[15px] text-gray-400 pointer-events-none select-none">
              {placeholder}
            </span>
          )}

          {/* contentEditable editor - ADDED focus and blur handlers */}
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={handleInput}
            onSelect={saveSelection}
            onKeyUp={saveSelection}
            onMouseUp={saveSelection}
            onFocus={handleEditorFocus}
            onBlur={handleEditorBlur}
            onKeyDown={(e) => {
              if (e.key === "Escape") { setMentionQuery(null); setEmojiOpen(false); return; }

              if (mentionQuery !== null && mentionPickerRef.current) {
                const count = mentionPickerRef.current.itemCount();
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setMentionActiveIndex((i) => (i + 1) % count);
                  return;
                }
                if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setMentionActiveIndex((i) => (i - 1 + count) % count);
                  return;
                }
                if (e.key === "Enter") {
                  e.preventDefault();
                  mentionPickerRef.current.selectAt(mentionActiveIndex);
                  return;
                }
              }

              if (e.key === "Enter" && !e.shiftKey && mentionQuery === null) {
                e.preventDefault();
                sendMessage();
              }
            }}
            className="w-full min-h-6 max-h-50 overflow-y-auto outline-none text-[15px] leading-6 whitespace-pre-wrap wrap-break-word"
            style={{ caretColor: "auto" }}
          />
        </div>

        {/* Bottom action bar */}
        <div className="relative flex items-center justify-between px-3 pb-2">

          {/* Emoji picker popup */}
          {emojiOpen && (
            <div className="absolute bottom-full left-0 mb-2 z-50">
              <EmoticonSelector
                onInsert={handleEmojiInsert}
                onSelected={() => setEmojiOpen(false)}
              />
            </div>
          )}

          <div className="flex items-center gap-1">
            <Attach onUpload={(f) => setAttachedFiles((p) => [...p, f])} />

            {/* Text formatting button now toggles the toolbar */}
            <Tooltip text="Text formatting">
              <button
                onClick={toggleToolbar}
                className="flex items-center justify-center w-7 h-7 rounded hover:bg-gray-100 text-gray-500 cursor-pointer"
              >
                <img src="/images/MessageInput/Aa.svg" alt="" className="w-4.5 h-4.5 border-b border-black opacity-80 " />
              </button>
            </Tooltip>

            <Tooltip text="Emoji">
              <button
                onMouseDown={(e) => {
                  e.preventDefault();
                  saveSelection();
                  setEmojiOpen((o) => !o);
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className={`flex items-center justify-center w-7 h-7 cursor-pointer rounded transition-colors ${emojiOpen ? "bg-gray-200 text-gray-700" : "text-gray-500 hover:bg-gray-100"
                  }`}
              >
                <img
                  src={isHovered ? "/images/MessageInput/smile1.svg" : "/images/MessageInput/smile.svg"}
                  alt=""
                  className={`w-4.5 transition-transform opacity-80 hover:opacity-90 duration-50 ${isHovered ? "rotate-35 bg-amber-400 rounded-[50%]" : "rotate-0"}`}
                />
              </button>
            </Tooltip>

            <Tooltip text="Mention someone">
              <button
                onMouseDown={(e) => {
                  e.preventDefault();
                  saveSelection();
                  openMentionPicker();
                }}
                className="flex items-center justify-center w-7 h-7 rounded cursor-pointer hover:bg-gray-100  text-gray-500"
              >
                <img src="/images/MessageInput/LuAtSign.svg" alt="" className="w-4.5 h-4.5 opacity-80" />
              </button>
            </Tooltip>

            <span className="text-gray-300 mx-1 text-xl select-none">|</span>

            <Tooltip text="Video clip">
              <button className="flex items-center justify-center w-7 h-7 rounded cursor-pointer hover:bg-gray-100 text-gray-500">
                <img src="/images/MessageInput/LuVideo.svg" alt="" className="w-4.5 h-4.5 opacity-80" />
              </button>
            </Tooltip>

            <Tooltip text="Voice message">
              <button className="flex items-center justify-center w-7 h-7 rounded  cursor-pointer hover:bg-gray-100 text-gray-500">
                <img src="/images/MessageInput/LuMic.svg" alt="" className="w-4.5 h-4.5 opacity-80" />
              </button>
            </Tooltip>

            <span className="text-gray-300 mx-1 text-xl select-none">|</span>

            <Tooltip text="Shortcuts">
              <button className="flex items-center justify-center w-7 h-7 rounded cursor-pointer hover:bg-gray-100 text-gray-500">
                <img src="/images/MessageInput/LuSlash.svg" alt="" className="w-4.5 h-4.5 opacity-80" />
              </button>
            </Tooltip>
          </div>

          <div className="flex items-center">
            <Tooltip text="Send message">
              <button
                onMouseDown={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                disabled={!canSend}
                className={`flex items-center justify-center w-8 rounded-l-md transition-colors ${canSend
                  ? "bg-[#007a5a] hover:bg-[#148567] h-7 text-white cursor-pointer"
                  : "border-gray-500 border-r opacity-30 text-gray-400 cursor-not-allowed"
                  }`}
              >
                <img
                  src="/images/MessageInput/Lusend.svg"
                  alt=""
                  className={`w-4 h-4 ${canSend ? "invert" : ""
                    }`}
                />
              </button>
            </Tooltip>

            <Tooltip text="Schedule send">
              <button
                disabled={!canSend}
                className={`flex items-center justify-center w-6 rounded-r-md border-l border-white/30 transition-colors ${canSend
                  ? "bg-[#007a5a] hover:bg-[#148567] h-7 text-white cursor-pointer"
                  : "opacity-30 cursor-not-allowed"
                  }`}
              >
                <img
                  src="/images/MessageInput/downdirection.svg"
                  alt=""
                  className={`w-4.5 h-4.5 ${canSend ? "invert" : ""
                    }`}
                />
              </button>
            </Tooltip>
          </div>
        </div>

      </div>
    </div>
  );
}