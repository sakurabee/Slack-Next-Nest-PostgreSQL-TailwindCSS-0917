"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { EmoticonSelector } from "../Emoticon";
import MessageContextMenu from "./MessageContextMenu";
import { useAuth } from "@/hooks/useAuth";
import { useMessage } from "@/hooks/useMessage";

type Item = {
  type: "img";
  src: string;
  label: string;
  action?: "emoji" | "menu" | "thread" | "react";
  numericCode?: number;
};

const items: Item[] = [
  { type: "img", src: "/images/MessageActionToolbar/check.png", label: "Mark as done", action: "react", numericCode: 201 },
  { type: "img", src: "/images/MessageActionToolbar/eyes.png", label: "Taking a look...", action: "react", numericCode: 202 },
  { type: "img", src: "/images/MessageActionToolbar/reaction.png", label: "Nicely done", action: "react", numericCode: 203 },
  { type: "img", src: "/images/MessageActionToolbar/smile.svg", label: "Find another reaction", action: "emoji" },
  { type: "img", src: "/images/MessageActionToolbar/reply.svg", label: "Reply in thread", action: "thread" },
  { type: "img", src: "/images/MessageActionToolbar/forward.svg", label: "Forward message..." },
  { type: "img", src: "/images/MessageActionToolbar/savelater.svg", label: "Save for later" },
  { type: "img", src: "/images/MessageActionToolbar/more.svg", label: "More actions", action: "menu" },
];

interface Props {
  setToolbarActive: (active: boolean) => void;
  onReplyInThread?: () => void;
  messageId: number;
  messageSenderId: number;
  messageChannelId: number;
  /** Hide "Reply in thread" (e.g. inside thread panel or for thread replies). */
  hideThreadAction?: boolean;
  onEditMessage: () => void;
  onDeleteMessage: () => void;
}

const MessageActionToolbar = ({
  setToolbarActive,
  onReplyInThread,
  messageId,
  messageSenderId,
  messageChannelId,
  hideThreadAction = false,
  onEditMessage,
  onDeleteMessage,
}: Props) => {
  const { user } = useAuth();
  const { toggleEmoticon } = useMessage();
  const currentUserId = user?.id != null ? Number(user.id) : null;

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [menuPosition, setMenuPosition] = useState<"top" | "bottom">("top");

  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const toolbarRootRef = useRef<HTMLDivElement>(null);

  const toolbarItems = useMemo(
    () => (hideThreadAction ? items.filter((i) => i.action !== "thread") : items),
    [hideThreadAction],
  );

  useEffect(() => {
    if (activeIndex === null && !showPicker) return;
    const onPointerDownCapture = (e: PointerEvent) => {
      const root = toolbarRootRef.current;
      const t = e.target;
      if (t instanceof Node && root?.contains(t)) return;
      setActiveIndex(null);
      setShowPicker(false);
    };
    document.addEventListener("pointerdown", onPointerDownCapture, true);
    return () => document.removeEventListener("pointerdown", onPointerDownCapture, true);
  }, [activeIndex, showPicker]);

  useEffect(() => {
    setToolbarActive(activeIndex !== null || showPicker);
  }, [activeIndex, showPicker, setToolbarActive]);

  const calculateMenuPosition = (button: HTMLButtonElement) => {
    const rect = button.getBoundingClientRect();
    setMenuPosition(rect.top < window.innerHeight / 2 ? "bottom" : "top");
  };

  const handleButtonClick = (index: number, item: Item) => {
    const button = buttonsRef.current[index];
    if (!button) return;
    calculateMenuPosition(button);
    if (item.action === "emoji") {
      setActiveIndex(null);
      setShowPicker(prev => !prev);
      return;
    }
    if (item.action === "react" && item.numericCode != null) {
      toggleEmoticon({ message_id: messageId, code: item.numericCode, channel_id: messageChannelId });
      setActiveIndex(null);
      setShowPicker(false);
      return;
    }
    if (item.action === "thread") {
      onReplyInThread?.();
      setActiveIndex(null);
      setShowPicker(false);
      return;
    }
    if (item.action === "menu") {
      setActiveIndex(prev => (prev === index ? null : index));
      setShowPicker(false);
      return;
    }
    setActiveIndex(null);
    setShowPicker(false);
  };

  const closeMenu = () => {
    setActiveIndex(null);
    setShowPicker(false);
  };

  const renderExpandedComponent = (item: Item) => {
    if (activeIndex === null) return null;
    const classPosition = menuPosition === "bottom" ? "top-full mt-1" : "bottom-full mb-1";
    if (item.action === "menu") {
      return (
        <div
          className={`absolute right-0 ${classPosition}`}
          onMouseDown={e => e.stopPropagation()}
          onClick={e => e.stopPropagation()}
        >
          <MessageContextMenu
            messageId={messageId}
            senderId={messageSenderId}
            currentUserId={currentUserId}
            channelId={messageChannelId}
            onEdit={() => { closeMenu(); onEditMessage(); }}
            onDelete={() => { closeMenu(); onDeleteMessage(); }}
          />
        </div>
      );
    }
    return null;
  };

  return (
    <div
      ref={toolbarRootRef}
      className="relative z-10 flex items-center bg-white border border-[#d1cfcf] rounded-[13.5px] px-1 py-1.5 shadow-[0_2px_6px_rgba(0,0,0,0.06)] w-fit h-10 cursor-pointer"
    >
      {showPicker && (
        <div className={`absolute right-0 z-[999] ${menuPosition === "bottom" ? "top-full mt-1" : "bottom-full mb-1"}`}>
          <EmoticonSelector
            messageId={messageId}
            onSelected={() => { setActiveIndex(null); setShowPicker(false); }}
          />
        </div>
      )}

      {toolbarItems.map((item, index) => (
        <div
          key={item.src + item.label}
          className="relative flex flex-col items-center"
          onMouseEnter={() => setHoveredIndex(index)}
        >
          {activeIndex === index && renderExpandedComponent(item)}
          <button
            ref={(el) => { buttonsRef.current[index] = el; }}
            aria-label={item.label}
            onFocus={() => setHoveredIndex(index)}
            onBlur={() => setHoveredIndex(null)}
            onClick={e => { e.stopPropagation(); e.preventDefault(); handleButtonClick(index, item); }}
            onMouseDown={e => e.stopPropagation()}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#f3f3f3] focus:bg-[#f3f3f3] outline-none cursor-pointer"
          >
            <img
              src={item.src}
              alt=""
              className={`w-4 h-4 transition-transform duration-150 ${hoveredIndex === index ? "scale-[1.2] rotate-[4deg]" : ""}`}
            />
          </button>
        </div>
      ))}
    </div>
  );
};

export default MessageActionToolbar;
