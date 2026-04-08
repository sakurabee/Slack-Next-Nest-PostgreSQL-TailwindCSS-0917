"use client";

import { useMessage } from "@/hooks/useMessage";
import { useCallback, useEffect, useState } from "react";

const KEY_SIDEBAR = "slackClone.sidebarWidth";
const KEY_THREAD = "slackClone.threadWidth";

type Props = {
  sidebar: React.ReactNode;
  main: React.ReactNode;
  thread: React.ReactNode;
};

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function VerticalHandle({
  onDrag,
  ariaLabel,
}: {
  onDrag: (deltaPx: number) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={ariaLabel}
      className="group relative bg-white w-0.5 hover:w-1 shrink-0 cursor-col-resize select-none bg-transparent hover:bg-[#1264a3] transition-all duration-200 ease-in-out -z-10"
      onMouseDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const startX = e.clientX;
        let lastX = startX;
        const onMove = (ev: MouseEvent) => {
          const dx = ev.clientX - lastX;
          lastX = ev.clientX;
          onDrag(dx);
        };
        const onUp = () => {
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      }}
    />
  );
}

export default function ChatShell({ sidebar, main, thread }: Props) {
  const { activeThreadParent } = useMessage();
  const [sidebarW, setSidebarW] = useState(280);
  const [threadW, setThreadW] = useState(420);

  useEffect(() => {
    const s = Number(localStorage.getItem(KEY_SIDEBAR));
    const t = Number(localStorage.getItem(KEY_THREAD));
    if (!Number.isNaN(s) && s >= 200 && s <= 520) setSidebarW(s);
    if (!Number.isNaN(t) && t >= 280 && t <= 900) setThreadW(t);
  }, []);

  const persist = useCallback((w: number, key: string) => {
    localStorage.setItem(key, String(Math.round(w)));
  }, []);

  const onSidebarDrag = useCallback(
    (dx: number) => {
      setSidebarW((w) => {
        const next = clamp(w + dx, 200, 520);
        persist(next, KEY_SIDEBAR);
        return next;
      });
    },
    [persist],
  );

  const onThreadDrag = useCallback(
    (dx: number) => {
      setThreadW((w) => {
        const next = clamp(w - dx, 280, 900);
        persist(next, KEY_THREAD);
        return next;
      });
    },
    [persist],
  );

  return (
    <div className="flex rounded-r-md h-[calc(100vh-44px)] w-full min-w-0 overflow-hidden  border-gray-600">
      <div
        className="shrink-0 overflow-hidden rounded-l-md"
        style={{ width: sidebarW, minWidth: 200, maxWidth: 520 }}
      >
        {sidebar}
      </div>
      <VerticalHandle onDrag={onSidebarDrag} ariaLabel="Resize channel list" />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
        {main}
      </div>
      {activeThreadParent && (
        <>
          <VerticalHandle onDrag={onThreadDrag} ariaLabel="Resize thread panel" />
          <div
            className="shrink-0 overflow-hidden"
            style={{ width: threadW, minWidth: 280, maxWidth: 900 }}
          >
            {thread}
          </div>
        </>
      )}
    </div>
  );
}
