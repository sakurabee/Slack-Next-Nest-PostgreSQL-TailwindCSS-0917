"use client";

//RJC

import Image from "next/image";
import { ReactNode, useEffect, useMemo, useRef, useState } from "react";
import MessageInput from "../Message/MessageInput";
import MessageItem from "@/components/ui/Message/MessageItem";
import { ThreadMenu } from "./ThreadMenu";
import { useMessage } from "@/hooks/useMessage";
import { usePanel } from "@/providers/panelProvider";

type Action = {
  key: string;
  label: string;
  src: string;
  tip: ReactNode;
  onClick?: () => void
};

function Tooltip({ children, content }: { children: ReactNode; content: ReactNode }) {
  return (
    <div className="group relative flex items-center justify-center">
      {children}
      <div className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#1d1c1d] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
        <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#1d1c1d]" />
        {content}
      </div>
    </div>
  );
}

export default function Thread() {
  const [menu, setMenu] = useState(false);
  const { activeThreadParent, threadMessagesByParent, closeThread, requestThreadMessages } = useMessage();
  const { closePanel } = usePanel();
  const channelId = activeThreadParent?.channel_id;
  const scrollRef = useRef<HTMLDivElement>(null);

  const replies = useMemo(() => {
    if (!activeThreadParent) return [];
    return threadMessagesByParent[activeThreadParent.id] ?? [];
  }, [activeThreadParent, threadMessagesByParent]);

  useEffect(() => {
    if (!activeThreadParent || !channelId) return;
    requestThreadMessages(activeThreadParent.id, channelId);
  }, [activeThreadParent, channelId, requestThreadMessages]);

  // Auto-scroll to bottom when replies change or thread switches
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [replies.length, activeThreadParent?.id]);

  if (!activeThreadParent) return null;

  const actions: Action[] = [
    {
      key: "summarize",
      label: "Summarize thread",
      src: "/summarize.svg",
      tip: (
        <div>
          <div><span className="mr-1 rounded bg-white px-1 py-[1px] text-[10px] font-bold text-black">PRO</span>Summarize thread</div>
          <div className="mt-1 text-[11px] text-white/90">Paid feature available with your free trial</div>
        </div>
      ),
    },
    { key: "more", label: "More actions", src: "/more_action.svg", tip: "More actions", onClick: () => setMenu((v) => !v) },
    { key: "close", label: "Close", src: "/close.svg", tip: "Close", onClick: () => { closeThread(); closePanel(); } },
  ];

  return (
    <div className="relative flex h-[calc(100vh-40px)] w-full min-w-0 flex-col border-l border-[#e5e5e5] bg-white shadow-xl">
      {menu && <ThreadMenu setMenu={setMenu} />}
      <div className="flex items-center justify-between border-b border-[#e5e5e5] px-4 py-3">
        <h2 className="text-[18px] font-bold text-[#1d1c1d]">Thread</h2>
        <div className="flex items-center gap-4 text-[#616061]">
          {actions.map(({ key, label, src, tip, onClick }) => (
            <Tooltip key={key} content={tip}>
              <button type="button" aria-label={label} onClick={onClick} className="cursor-pointer text-lg">
                <Image src={src} alt={label} width={18} height={18} />
              </button>
            </Tooltip>
          ))}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto">
        <MessageItem message={activeThreadParent} variant="thread" />
        <div className="mt-4 flex items-center gap-3 p-2">
          <span className="shrink-0 text-[13px] leading-none text-[#616061]">{replies.length} replies</span>
          <div className="h-px w-full bg-[#d1d2d3]" />
        </div>
        <div className="mt-4 space-y-3">
          {replies.map((reply) => (
            <MessageItem key={reply.id} message={reply} variant="thread" />
          ))}
        </div>
        <div className="mt-4 border-t border-[#e5e5e5]">
          <MessageInput parentId={activeThreadParent.id} />
        </div>
      </div>
    </div>
  );
}