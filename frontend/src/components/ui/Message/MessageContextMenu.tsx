"use client";

import { MenuItem, Divider, EditIcon, UnreadIcon, ClockIcon, BellOffIcon, LinkIcon, CopyIcon } from "./MessageContextMenu/MenuIcons";

interface Props {
  messageId: number;
  senderId: number;
  currentUserId: number | null;
  channelId?: number;
  isPrivileged?: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

export default function MessageContextMenu({ senderId, currentUserId, isPrivileged = false, onEdit, onDelete }: Props) {
  const isOwner = currentUserId != null && senderId === currentUserId;
  const canDelete = isOwner || isPrivileged;

  return (
    <div className="w-[240px] bg-white rounded-md border border-[#e5e5e5] shadow-[0_4px_12px_rgba(0,0,0,0.15)] py-1 text-[13px] text-[#1d1c1d]">
      {isOwner && <MenuItem label="Edit message" shortcut="E" onClick={onEdit}><EditIcon /></MenuItem>}
      <MenuItem label="Mark unread" shortcut="U"><UnreadIcon /></MenuItem>
      <MenuItem label="Remind me" right="›"><ClockIcon /></MenuItem>
      <MenuItem label="Turn off notifications for replies"><BellOffIcon /></MenuItem>
      <Divider />
      <MenuItem label="Copy link" shortcut="L"><LinkIcon /></MenuItem>
      <MenuItem label="Copy message" shortcut="Ctrl+C"><CopyIcon /></MenuItem>
      <Divider />
      <MenuItem label="Organize" right="›" />
      <MenuItem label="Connect to apps" right="›" />
      {canDelete && (
        <>
          <Divider />
          <button onClick={onDelete} className="group w-full flex items-center justify-between px-3 h-[32px] hover:bg-[#e01e5a] cursor-pointer">
            <span className="text-[#e01e5a] group-hover:text-white font-medium">Delete message…</span>
            <span className="text-[12px] text-gray-400 group-hover:text-white">delete</span>
          </button>
        </>
      )}
    </div>
  );
}
