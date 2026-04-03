"use client";

import { useState } from "react";

interface Props {
  workspaceId?: string;
}

export default function CopyInviteButton({ workspaceId }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const link = workspaceId
      ? `${window.location.origin}/auth/login?workspace=${workspaceId}`
      : `${window.location.origin}/auth/login`;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      console.error("Copy failed", e);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="
        inline-flex items-center gap-[8px]
        px-[12px] h-[36px]
        rounded-[8px]
        border border-[#c4c4c4]
        bg-[#f8f8f8]
        text-[#1d1c1d] text-[14px] font-medium
        hover:bg-[#f1f1f1]
        active:bg-[#e8e8e8]
        cursor-pointer
        transition
      "
    >
      {/* 🔗 Link Icon (Slack-style) */}
      <svg
        viewBox="0 0 24 24"
        className="w-[16px] h-[16px]"
        fill="none"
        stroke="#1d1c1d"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10 13a5 5 0 007.07 0l2.83-2.83a5 5 0 00-7.07-7.07L10 5" />
        <path d="M14 11a5 5 0 00-7.07 0L4.1 13.83a5 5 0 007.07 7.07L14 19" />
      </svg>

      {/* Text */}
      <span>
        {copied ? "Copied!" : "Copy Invite Link"}
      </span>
    </button>
  );
}