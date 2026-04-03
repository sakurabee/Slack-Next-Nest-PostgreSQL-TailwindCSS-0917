"use client";

// auth : KCJ

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

type MenuItemProps = {
  icon: string;
  title: string;
  description: string;
  badge?: string;
  wrapperClass: string;
};

const SidebarCreateMenuItem = ({
  icon,
  title,
  description,
  badge,
  wrapperClass,
}: MenuItemProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleHoverIcon = (icon: string) =>
    isHovered ? icon.replace(".svg", "_hovered.svg") : icon;

  return (
    <div
      className="group flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-[#f8f8f8] transition-all duration-150"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => { console.log("Hello!") }}
    >
      <div className={`w-9 h-9 flex items-center justify-center rounded-full ${wrapperClass}`}>
        <Image
          src={handleHoverIcon(icon)}
          alt={title}
          width={16}
          height={16}

        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-medium text-[#1d1c1d]">{title}</span>
          {badge && (
            <span className="text-[10px] font-semibold text-white bg-[#83388a] px-[6px] py-[1px] rounded">
              {badge}
            </span>
          )}
        </div>
        <p className="text-[12px] text-[#616061] truncate">{description}</p>
      </div>
    </div>
  );
};

const SidebarCreateMenu = ({ onClose, onInvitePeople }: { onClose?: () => void; onInvitePeople?: () => void }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose?.();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  return (
    <div ref={ref} className="w-[360px] rounded-xl bg-white shadow-[0_8px_20px_rgba(0,0,0,0.25)] overflow-hidden">
      <div className="px-4 pt-3 pb-2 text-[15px] font-semibold text-[#1d1c1d]">Create</div>
      <div className="py-1">
        {[
          { icon: "/sidebarIcons/MessageIcon.svg", title: "Message", description: "Start a conversation in a DM or channel", wrapperClass: "bg-[#f6e4ff] text-[#611f69] group-hover:bg-[#611f69]" },
          { icon: "/sidebarIcons/ChannelIcon.svg", title: "Channel", description: "Start a group conversation by topic", wrapperClass: "bg-[#eaeaea] text-[#333133] group-hover:bg-[#333133]" },
          { icon: "/sidebarIcons/HuddleIcon.svg", title: "Huddle", description: "Start a video or audio chat", wrapperClass: "bg-[#c3f6e0] text-[#24795f] group-hover:bg-[#24795f]" },
          { icon: "/sidebarIcons/CanvasIcon.svg", title: "Canvas", description: "Create and share content", badge: "PRO", wrapperClass: "bg-[#c2e6fd] text-[#225f9a] group-hover:bg-[#225f9a]" },
          { icon: "/sidebarIcons/ListIcon.svg", title: "List", description: "Track and manage projects", badge: "PRO", wrapperClass: "bg-[#fde3aa] text-[#8e5b00] group-hover:bg-[#8e5b00]" },
          { icon: "/sidebarIcons/WorkflowIcon.svg", title: "Workflow", description: "Automate everyday tasks", wrapperClass: "bg-[#ffd6d5] text-[#a03925] group-hover:bg-[#a03925]" },
        ].map((item, index) => (
          <SidebarCreateMenuItem key={index} {...item} />
        ))}
      </div>
      <div className="border-t border-[#e5e5e5]" />
      <div className="group flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-[#f8f8f8] transition-all duration-150" onClick={() => { onClose?.(); onInvitePeople?.(); }}>
        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-[#333133] group-hover:bg-[#333133]">
          <Image src="/sidebarIcons/InviteIcon.svg" alt="Invite people" width={16} height={16} className="group-hover:invert" />
        </div>
        <span className="text-[14px] font-medium text-[#1d1c1d]">Invite people</span>
      </div>
    </div>
  );
};

export default SidebarCreateMenu;