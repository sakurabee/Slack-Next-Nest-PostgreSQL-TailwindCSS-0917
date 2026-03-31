"use client";

//KIH

import { useState, useRef, useContext } from "react";
import { MessageContext } from "@/providers/messageProvider";
import Attach from "./Attach";

/* ================= TYPES ================= */

type Divider = "divider";

type IconItem = {
  icon: string;
  alt: string;
};

type ToolbarItem = Divider | IconItem;

/* ================= DATA ================= */

const topToolbar: ToolbarItem[] = [
  { icon: "/images/MessageInput/bold.svg", alt: "bold" },
  { icon: "/images/MessageInput/italic.svg", alt: "italic" },
  { icon: "/images/MessageInput/underline.svg", alt: "underline" },
  { icon: "/images/MessageInput/crossword.svg", alt: "strike" },
  "divider",
  { icon: "/images/MessageInput/link.svg", alt: "link" },
  { icon: "/images/MessageInput/orderedlist.svg", alt: "ordered list" },
  { icon: "/images/MessageInput/bulletedlist.svg", alt: "bulleted list" },
  "divider",
  { icon: "/images/MessageInput/blockquote.svg", alt: "quote" },
  { icon: "/images/MessageInput/code.svg", alt: "code" },
  { icon: "/images/MessageInput/codeblock.svg", alt: "code block" },
];

const bottomLeft: ToolbarItem[] = [
  { icon: "/images/MessageInput/hideformating.svg", alt: "format" },
  { icon: "/images/MessageInput/smile.svg", alt: "emoji" },
  { icon: "/images/MessageInput/mention someone.svg", alt: "mention" },
  "divider",
  { icon: "/images/MessageInput/camera.svg", alt: "camera" },
  { icon: "/images/MessageInput/voice.svg", alt: "voice" },
  "divider",
  { icon: "/images/MessageInput/runshort.svg", alt: "shortcut" },
];

const rightActions: ToolbarItem[] = [
  { icon: "/images/MessageInput/paperplane.svg", alt: "send" },
  "divider",
  { icon: "/images/MessageInput/schedule.svg", alt: "schedule" },
];

/* ================= PROPS ================= */

type MessageInputProps = {
  placeholder?: string;
  onSend?: (message: string, files?: File[]) => void;
  parentId?: number | null;
};

type IconButtonProps = {
  icon: string;
  alt: string;
  onClick?: () => void;
};

/* ================= COMPONENT ================= */

export default function MessageInput({
  placeholder = "Message #channel",
  onSend,
  parentId = null,
}: MessageInputProps) {
  const [message, setMessage] = useState("");
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const messageContext = useContext(MessageContext);

  /* ================= HANDLERS ================= */

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const value = e.target.value;
    setMessage(value);

    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";
    }
  }

  function handleFileAttach(file: File) {
    setAttachedFiles((prev) => [...prev, file]);
  }

  function removeAttachedFile(index: number) {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function sendMessage() {
    if (!message.trim() && attachedFiles.length === 0) return;

    if (onSend) {
      onSend(message, attachedFiles);
    } else {
      // Build content: if there are files, append their names to the message
      const fileNames = attachedFiles.map((f) => f.name).join(", ");
      const content = attachedFiles.length > 0
        ? `${message}${message ? "\n" : ""}[Files: ${fileNames}]`
        : message;
      messageContext?.createMessage({ content, parent_id: parentId });
    }

    setMessage("");
    setAttachedFiles([]);
  }

  /* ================= UI COMPONENTS ================= */

  function IconButton({ icon, alt, onClick }: IconButtonProps) {
    return (
      <button
        onClick={onClick}
        className="cursor-pointer w-[18px] hover:opacity-80"
      >
        <img src={icon} alt={alt} />
      </button>
    );
  }

  function ActionButton({ icon, alt }: IconButtonProps) {
    const canSend = message.trim() || attachedFiles.length > 0;
    return (
      <button
        disabled={!canSend}
        className="cursor-pointer w-[16px] disabled:opacity-40"
        onClick={sendMessage}
      >
        <img src={icon} alt={alt} />
      </button>
    );
  }

  /* ================= RENDER ================= */

  return (
    <div className="px-4 pb-4">
      <div className="w-full border border-gray-400 rounded-[10px] bg-[var(--background)] text-[var(--foreground)] py-2 px-3">

        {/* Top Toolbar */}
        <div className="flex items-center gap-3 text-gray-400 mb-2">
          {topToolbar.map((item, i) => {
            if (item === "divider") {
              return <span key={i} className="mx-2 text-gray-700">|</span>;
            }
            return <IconButton key={i} icon={item.icon} alt={item.alt} />;
          })}
        </div>

        {/* Attached files preview */}
        {attachedFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {attachedFiles.map((file, i) => (
              <div
                key={i}
                className="flex items-center gap-1 bg-[#f8f8f8] border border-gray-300 rounded px-2 py-1 text-xs text-[#1d1c1d]"
              >
                <span className="max-w-[120px] truncate">{file.name}</span>
                <button
                  onClick={() => removeAttachedFile(i)}
                  className="text-gray-400 hover:text-gray-700 ml-1 leading-none"
                  aria-label="Remove file"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          className="w-full bg-transparent outline-none resize-none text-[15.5px] max-h-[400px] overflow-y-auto placeholder-gray-500 pt-1"
          rows={1}
          placeholder={placeholder}
          value={message}
          onChange={handleChange}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
        />

        {/* Bottom Actions */}
        <div className="flex items-center justify-between mt-2 text-gray-400">

          {/* Left — Attach button first, then the rest */}
          <div className="flex items-center gap-3">
            <Attach onUpload={handleFileAttach} />
            {bottomLeft.map((item, i) => {
              if (item === "divider") {
                return <span key={i} className="mx-2 text-gray-700">|</span>;
              }
              return <IconButton key={i} icon={item.icon} alt={item.alt} />;
            })}
          </div>

          {/* Right */}
          <div className="flex items-center">
            {rightActions.map((item, i) => {
              if (item === "divider") {
                return <span key={i} className="mx-2 text-gray-600">|</span>;
              }
              return <ActionButton key={i} icon={item.icon} alt={item.alt} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
