"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import MessageActionToolbar from "@/components/ui/Message/MessageActionToolbar";
import ForwardMessageModal from "@/components/ui/Message/ForwardMessageModal";
import { ChannelMessage } from "@/types/message";
import { useMessage } from "@/hooks/useMessage";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import { resolveMediaUrl } from "@/lib/utils";
import { MentionUser } from "@/components/ui/Message/MentionPicker";
import { useUserStatus } from "@/providers/userStatusContext";
import { usePanel } from "@/providers/panelProvider";
import MentionHoverCard from "@/components/ui/Message/MentionHoverCard";
import { createPortal } from "react-dom";
import { DeleteConfirmDialog } from "./MessageItem/DeleteConfirmDialog";
import { MessageBody } from "./MessageItem/MessageBody";

type MessageItemProps = {
  message: ChannelMessage;
  variant?: "channel" | "thread";
  members?: MentionUser[];
  isBookmarked?: boolean;
  onToggleBookmark?: (messageId: number) => void;
};

function senderStatusDotClass(status?: string) {
  switch (status) {
    case "away": return "bg-amber-400";
    case "busy": return "bg-red-500";
    case "offline": return "bg-gray-500";
    default: return "bg-emerald-500";
  }
}

const MessageItem = ({ message, variant = "channel", members = [], isBookmarked = false, onToggleBookmark }: MessageItemProps) => {
  const [messageAction, setMessageAction] = useState(false);
  const [isToolbarActive, setIsToolbarActive] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(message.content);
  const [showForward, setShowForward] = useState(false);
  const [isHoverMention, setIsHoverMention] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [hoveredMention, setHoveredMention] = useState<{ user: MentionUser; rect: DOMRect } | null>(null);
  const editInputRef = useRef<HTMLTextAreaElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { openThread, toggleEmoticon, editMessage, deleteMessage, threadPreviewsByParent } = useMessage();
  const { user } = useAuth();
  const { statuses } = useUserStatus();
  const { openProfile } = usePanel();
  const { channels, workspaceCreatorId } = useChannel();

  const sender = message.sender ?? message.user;
  const isOwnMessage = sender?.id != null && user?.id != null && Number(sender.id) === Number(user.id);
  const displaySender = isOwnMessage ? { ...sender, name: user.name, display_name: user.display_name, avatar: user.avatar } : sender;
  const currentUserId = user?.id != null ? Number(user.id) : null;
  const currentChannel = channels.find((c) => c.id === message.channel_id);
  const isPrivileged = (currentUserId != null && currentChannel?.creator_id === currentUserId) || (currentUserId != null && workspaceCreatorId != null && currentUserId === workspaceCreatorId);
  const liveStatus = statuses[sender?.id ?? 0] ?? displaySender?.status;
  const creator = displaySender?.display_name ?? displaySender?.name ?? "Unknown";
  const avatarSrc = resolveMediaUrl(displaySender?.avatar) ?? "/init-avatar.png";
  const hideThreadAction = variant === "thread" || message.parent_id != null;
  const time = message.created_at ? new Date(message.created_at).toLocaleString() : "";
  const isForwarded = message.content.startsWith("Forwarded from ") || message.content.startsWith("Forwarded message:");

  const groupedEmoticons = Object.values(
    (message.emoticons ?? []).reduce<Record<number, { code: number; count: number; users: number[]; names: string[] }>>((acc, item) => {
      if (!acc[item.code]) acc[item.code] = { code: item.code, count: 0, users: [], names: [] };
      if (typeof item.creator_id === "number" && !acc[item.code].users.includes(item.creator_id)) {
        acc[item.code].users.push(item.creator_id);
        acc[item.code].names.push(item.creator?.display_name ?? item.creator?.name ?? `User ${item.creator_id}`);
      }
      acc[item.code].count = acc[item.code].users.length;
      return acc;
    }, {}),
  );

  const handleOpenSenderProfile = useCallback(() => {
    openProfile({ id: displaySender?.id, isSelf: isOwnMessage, name: displaySender?.display_name ?? displaySender?.name ?? "User", name1: displaySender?.display_name ?? displaySender?.name ?? "User", avatar: avatarSrc, email: displaySender?.email ?? "", status: (liveStatus === "online" || liveStatus === "offline") ? liveStatus : "online", lastSeen: "local time" });
  }, [openProfile, displaySender, avatarSrc, liveStatus, isOwnMessage]);

  const mentionCallbacks = {
    onHover: (u: MentionUser, rect: DOMRect) => { if (closeTimerRef.current) clearTimeout(closeTimerRef.current); setHoveredMention({ user: u, rect }); },
    onLeave: () => { closeTimerRef.current = setTimeout(() => setHoveredMention(null), 120); },
    onClick: (u: MentionUser) => { setHoveredMention(null); openProfile({ id: u.id, isSelf: false, name: u.display_name ?? u.name ?? "User", name1: u.display_name ?? u.name ?? "User", avatar: resolveMediaUrl(u.avatar) ?? "/init-avatar.png", email: "", status: (u.status === "online" || u.status === "offline") ? u.status : "online", lastSeen: "local time" }); },
  };

  const handleSaveEdit = () => {
    const trimmed = editContent.trim();
    if (!trimmed || trimmed === message.content) { setIsEditing(false); setEditContent(message.content); return; }
    editMessage({ id: message.id, content: trimmed, channel_id: message.channel_id });
    setIsEditing(false);
  };

  useEffect(() => {
    if (isEditing && editInputRef.current) { const el = editInputRef.current; el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  }, [isEditing]);

  return (
    <>
      <div
        className={`relative px-5 flex gap-2 text-[var(--forground)] transition-colors ${isBookmarked ? "bg-[#e8f4fd] hover:bg-[#daeef9]" : isForwarded ? "bg-[rgba(0,0,0,0.04)] hover:bg-[rgba(0,0,0,0.07)]" : "hover:bg-[var(--dark-background)]"} ${isBookmarked ? "pt-5 pb-2" : "py-2"}`}
        onMouseOver={() => { if (!isToolbarActive && !isEditing) setMessageAction(true); }}
        onMouseLeave={() => { if (!isToolbarActive) setMessageAction(false); }}
      >
        {isBookmarked && (
          <div className="absolute -top-3 left-5 flex items-center gap-1 text-[11px] font-semibold text-[#1264a3] cursor-pointer select-none z-10" onClick={() => onToggleBookmark?.(message.id)} title="Remove from saved">
            <svg className="w-3 h-3 fill-[#1264a3]" viewBox="0 0 24 24"><path d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2z" /></svg>
            Saved for later
          </div>
        )}
        <div className="mr-2 mt-0 relative shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={avatarSrc} width={36} height={36} onClick={handleOpenSenderProfile} className="w-9 h-9 rounded object-cover flex items-center justify-center font-semibold cursor-pointer hover:opacity-80 transition-opacity" alt="" onMouseEnter={(e) => {
            setIsHoverMention(isOwnMessage)
            // ✅ clear existing timer (prevents flicker)
            if (closeTimerRef.current) clearTimeout(closeTimerRef.current);

            // ✅ correct element reference
            const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();

            if (displaySender) {
              setHoveredMention({
                user: displaySender,
                rect,
              });
            }
          }}
            onMouseLeave={() => {
              closeTimerRef.current = setTimeout(() => {
                setHoveredMention(null);
              }, 120);
            }} />
          <span className={`absolute -right-1 top-7.5 w-3 h-3 rounded-full border-2 border-white ${senderStatusDotClass(liveStatus)}`} title={liveStatus ?? "online"} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span onClick={handleOpenSenderProfile} className="font-semibold text-[15px] text-[var(--foreground)] hover:underline cursor-pointer" onMouseEnter={(e) => {
              // ✅ clear existing timer (prevents flicker)
              if (closeTimerRef.current) clearTimeout(closeTimerRef.current);

              // ✅ correct element reference
              const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();

              if (displaySender) {
                setHoveredMention({
                  user: displaySender,
                  rect,
                });
              }
            }}
              onMouseLeave={() => {
                closeTimerRef.current = setTimeout(() => {
                  setHoveredMention(null);
                }, 120);
              }}>{creator}</span>
            <div className="relative group inline-block">
              <span className="text-xs cursor-pointer hover:underline">{time}</span>
              <div className="absolute left-1/2 -translate-x-1/2 -top-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 pointer-events-none z-50">
                <div className="bg-black text-white text-[11px] px-2 py-1 rounded shadow-md whitespace-nowrap">{time}</div>
                <div className="w-2 h-2 bg-black rotate-45 mx-auto -mt-1"></div>
              </div>
            </div>
          </div>
          {isEditing ? (
            <MessageEditForm editContent={editContent} onChange={setEditContent} onSave={handleSaveEdit} onCancel={() => { setIsEditing(false); setEditContent(message.content); }} editInputRef={editInputRef} />
          ) : (
            <div>
              <p className="font-medium px-1 rounded whitespace-pre-wrap" onMouseEnter={(e) => { setIsHoverMention(false) }} >{renderMentions(message.content, members, mentionCallbacks)}</p>
              {message.files && message.files.length > 0 && (
                <div className="flex flex-col gap-2 mt-2">{message.files.map((file) => <FileAttachment key={file.id} file={file} />)}</div>
              )}
              <EmoticonBadges groupedEmoticons={groupedEmoticons} messageId={message.id} onReactionClick={(code) => toggleEmoticon({ message_id: message.id, code, channel_id: message.channel_id })} />
              {variant === "channel" && !message.parent_id && (() => {
                const preview = threadPreviewsByParent[message.id];
                if (!preview || preview.reply_count === 0) return null;
                return <ThreadPreviewBar preview={preview} onClick={() => openThread(message)} />;
              })()}
            </div>
          )}
          <MessageBody
            message={message} variant={variant} members={members}
            isEditing={isEditing} editContent={editContent} editInputRef={editInputRef}
            groupedEmoticons={groupedEmoticons} mentionCallbacks={mentionCallbacks}
            onEditChange={setEditContent} onSaveEdit={handleSaveEdit}
            onCancelEdit={() => { setIsEditing(false); setEditContent(message.content); }}
            onReactionClick={(code) => toggleEmoticon({ message_id: message.id, code, channel_id: message.channel_id })}
            onOpenThread={() => openThread(message)}
            threadPreview={threadPreviewsByParent[message.id]}
          />
        </div>
        {messageAction && !isEditing && (
          <div className="absolute right-8 -top-5">
            <MessageActionToolbar setToolbarActive={setIsToolbarActive} onReplyInThread={() => openThread(message)} messageId={message.id} messageSenderId={message.sender_id} messageChannelId={message.channel_id} hideThreadAction={hideThreadAction} onEditMessage={() => { setEditContent(message.content); setIsEditing(true); }} onDeleteMessage={() => setShowDeleteConfirm(true)} isBookmarked={isBookmarked} onToggleBookmark={() => onToggleBookmark?.(message.id)} onForward={() => setShowForward(true)} isPrivileged={isPrivileged} />
          </div>
        )}
      </div>
      {hoveredMention && typeof window !== "undefined" && createPortal(
        <MentionHoverCard user={hoveredMention.user} isHoverMention={isHoverMention} anchorRect={hoveredMention.rect} onClose={() => setHoveredMention(null)} onMouseEnter={() => { if (closeTimerRef.current) clearTimeout(closeTimerRef.current); }} onMouseLeave={() => { closeTimerRef.current = setTimeout(() => setHoveredMention(null), 120); }} onViewProfile={() => mentionCallbacks.onClick(hoveredMention.user)} />,
        document.body
      )}
      {showForward && <ForwardMessageModal open={showForward} onClose={() => setShowForward(false)} messageContent={message.content} senderName={creator} />}
      {showDeleteConfirm && <DeleteConfirmDialog avatarSrc={avatarSrc} creator={creator} content={message.content} onCancel={() => setShowDeleteConfirm(false)} onConfirm={() => { deleteMessage({ id: message.id, channel_id: message.channel_id }); setShowDeleteConfirm(false); }} />}
    </>
  );
};

export default MessageItem;
