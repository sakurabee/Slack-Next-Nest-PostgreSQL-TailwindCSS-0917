"use client";

//KIH

import React, { useState } from "react";

// ================= TYPES =================

type ThreadMenuItem = {
  label: string;
  icons?: string;
  shortcut?: string;
  selectImg?: string;
  onClick?: () => void;
};

type ThreadMenuEntry = ThreadMenuItem | "divider";

interface ThreadMenuProps {
  items?: readonly ThreadMenuEntry[];
  setMenu: React.Dispatch<React.SetStateAction<boolean>>;
}

// ================= DEFAULT DATA =================

const defaultItems: ThreadMenuEntry[] = [
  { label: "Turn off notifications for replies" },
  {
    label: "Copy link",
    shortcut: "L",
    onClick: () => alert("Copy link clicked"),
  },
  { label: "Start huddle in thread" },
  "divider",
  {
    label: "Open in split view",
    icons: "/images/ThreadMenu/split.svg",
    selectImg: "/images/ThreadMenu/split-white.svg",
  },
];

// ================= COMPONENT =================

export const ThreadMenu = ({
  items = defaultItems,
  setMenu,
}: ThreadMenuProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-[300px] h-[163px] rounded-md border border-gray-200 bg-white shadow-md p-1 absolute z-10 right-0 top-10">
      {items.map((item, i) =>
        item === "divider" ? (
          <div key={`d-${i}`} className="my-1 border-t border-gray-200" />
        ) : (
          <button
            key={`${item.label}-${i}`}
            type="button"
            onClick={() => {item.onClick; setMenu(false)}}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="flex w-full items-center justify-between px-3 py-2 text-sm rounded-md text-gray-900 hover:bg-[#1F5F93] hover:text-white"
          >
            <span className="flex gap-2 items-center">
              {item.icons && (
                <img
                  className="w-4"
                  src={
                    hoveredIndex === i
                      ? item.selectImg || item.icons
                      : item.icons
                  }
                  alt="icons"
                />
              )}
              {item.label}
            </span>

            {item.shortcut && (
              <span className="text-xs text-gray-400">{item.shortcut}</span>
            )}
          </button>
        ),
      )}
    </div>
  );
};
