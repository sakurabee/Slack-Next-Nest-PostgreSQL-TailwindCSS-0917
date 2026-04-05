"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import MessageActionToolbar from "@/components/ui/Message/MessageActionToolbar";
import ForwardMessageModal from "@/components/ui/Message/ForwardMessageModal";
import { MdOutlineAddReaction } from "react-icons/md";
import { ChannelMessage, MessageFile } from "@/types/message";
import { useMessage } from "@/hooks/useMessage";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import { emoticonByNumericCode, emoticonImagePath } from "@/temp/emoticonCatalog";
import { resolveMediaUrl } from "@/lib/utils";
import { getApiBaseUrl } from "@/config/publicBackend";
import { renderMentions } from "@/lib/renderMentions";
import { MentionUser } from "@/components/ui/Message/MentionPicker";
import ThreadPreviewBar from "@/components/ui/Message/ThreadPreviewBar";
import { useUserStatus } from "@/providers/userStatusContext";
import { usePanel } from "@/providers/panelProvider";
import EmoticonSelector from "@/components/ui/Emoticon/EmoticonSelector";
import MentionHoverCard from "@/components/ui/Message/MentionHoverCard";
import { createPortal } from "react-dom";

/** Fetch the file with the JWT token and trigger a browser download via blob URL. */
async function downloadFileWithAuth(storedFilename: string, originalName: string) {
  const token = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;
  const url = `${getApiBaseUrl()}/messages/download/${encodeURIComponent(storedFilename)}`;
  const res = await fetch(url, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) {
    console.error("Download failed:", res.status);
    return;
  }
  const blob = await res.blob();
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = originalName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(blobUrl);
}

function FileAttachment({ file }: { file: MessageFile }) {
  const [downloading, setDownloading] = useState(false);
  const fileName = file.name ?? "file";
  const storedFilename = file.url?.split("/").pop() ?? fileName;
  const fileUrl = file.url ? resolveMediaUrl(file.url) : undefined;
  const isImage = file.mime_type?.startsWith("image/");

  const handleDownload = useCallback(async () => {
    setDownloading(true);
    await downloadFileWithAuth(storedFilename, fileName);
    setDownloading(false);
  }, [storedFilename, fileName]);

  if (isImage && fileUrl) {
    return (
      <div className="border border-gray-200 rounded-lg overflow-hidden max-w-[360px] bg-[#f8f8f8]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={fileUrl}
          alt={fileName}
          className="max-w-full max-h-64 object-contain block cursor-pointer"
          onClick={handleDownload}
        />
        <div className="flex items-center justify-between px-3 py-1.5 border-t border-gray-200">
          <span className="text-xs text-gray-600 truncate max-w-[260px]">{fileName}</span>
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="ml-2 text-xs text-[#1264a3] hover:underline disabled:opacity-50 shrink-0"
          >
            {downloading ? "…" : "Download"}
          </button>
        </div>
      </div>
    );
  }

  // Generic file card (Slack-style)
  const ext = fileName.includes(".") ? fileName.split(".").pop()?.toUpperCase() ?? "FILE" : "FILE";
  return (
    <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-3 py-2.5 bg-[#f8f8f8] max-w-[360px]">
      <div className="flex items-center justify-center w-10 h-10 rounded bg-[#e8e8e8] text-[11px] font-bold text-gray-500 shrink-0">
        {ext}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[#1d1c1d] truncate">{fileName}</p>
        <p className="text-xs text-gray-500">{file.mime_type ?? "file"}</p>
      </div>
      <button
        onClick={handleDownload}
        disabled={downloading}
        className="text-xs text-[#1264a3] hover:underline disabled:opacity-50 shrink-0"
      >
        {downloading ? "…" : "Download"}
      </button>
    </div>
  );
}

type MessageItemProps = {
  message: ChannelMessage;
  /** When `thread`, nested threads are disabled and the thread action is hidden. */
  variant?: "channel" | "thread";
  members?: MentionUser[];
  isBookmarked?: boolean;
  onToggleBookmark?: (messageId: number) => void;
};

function senderStatusDotClass(status?: string) {
  switch (status) {
    case "away":
      return "bg-amber-400";
    case "busy":
      return "bg-red-500";
    case "offline":
      return "bg-gray-500";
    default:
      return "bg-emerald-500";
  }
}

const MessageItem = ({ message, variant = "channel", members = [], isBookmarked = false, onToggleBookmark }: MessageItemProps) => {
  const [messageAction, setMessageAction] = useState(false);
  const [isToolbarActive, setIsToolbarActive] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(message.content);
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [showForward, setShowForward] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [hoveredMention, setHoveredMention] = useState<{ user: MentionUser; rect: DOMRect } | null>(null);

  const isForwarded = message.content.startsWith("Forwarded from ") || message.content.startsWith("Forwarded message:");
  const editInputRef = useRef<HTMLTextAreaElement>(null);
  const selectorRef = useRef<HTMLDivElement>(null);
  const addBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { openThread, toggleEmoticon, editMessage, deleteMessage, threadPreviewsByParent } = useMessage();
  const { user } = useAuth();
  const { statuses } = useUserStatus();
  const { openProfile } = usePanel();
  const { channels, workspaceCreatorId } = useChannel();

  const sender = message.sender ?? message.user;
  // If this message was sent by the current user, override stale sender info
  // with the live auth user so profile updates reflect immediately.
  const isOwnMessage = sender?.id != null && user?.id != null && Number(sender.id) === Number(user.id);
  const displaySender = isOwnMessage
    ? { ...sender, name: user.name, display_name: user.display_name, avatar: user.avatar }
    : sender;

  // Determine if current user has elevated delete privileges (workspace admin or channel creator)
  const currentUserId = user?.id != null ? Number(user.id) : null;
  const currentChannel = channels.find((c) => c.id === message.channel_id);
  const isChannelCreator = currentUserId != null && currentChannel?.creator_id === currentUserId;
  const isWorkspaceAdmin = currentUserId != null && workspaceCreatorId != null && currentUserId === workspaceCreatorId;
  const isPrivileged = isChannelCreator || isWorkspaceAdmin;

  const liveStatus = statuses[sender?.id ?? 0] ?? displaySender?.status;
  const creator = displaySender?.display_name ?? displaySender?.name ?? displaySender?.username ?? "Unknown";
  const avatarSrc = resolveMediaUrl(displaySender?.avatar) ?? "/init-avatar.png";
  const hideThreadAction = variant === "thread" || message.parent_id != null;
  const time = message.created_at ? new Date(message.created_at).toLocaleString() : "";

  const handleOpenSenderProfile = useCallback(() => {
    const isSelf = isOwnMessage;
    openProfile({
      id: displaySender?.id,
      isSelf,
      name: displaySender?.display_name ?? displaySender?.name ?? "User",
      name1: displaySender?.display_name ?? displaySender?.name ?? "User",
      avatar: avatarSrc,
      email: displaySender?.email ?? "",
      status: (liveStatus === "online" || liveStatus === "offline") ? liveStatus : "online",
      lastSeen: "local time",
    });
  }, [openProfile, displaySender, avatarSrc, liveStatus, isOwnMessage]);

  const mentionCallbacks = {
    onHover: (user: MentionUser, rect: DOMRect) => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      setHoveredMention({ user, rect });
    },
    onLeave: () => {
      closeTimerRef.current = setTimeout(() => setHoveredMention(null), 120);
    },
    onClick: (user: MentionUser) => {
      setHoveredMention(null);
      openProfile({
        id: user.id,
        isSelf: false,
        name: user.display_name ?? user.name ?? "User",
        name1: user.display_name ?? user.name ?? "User",
        avatar: resolveMediaUrl(user.avatar) ?? "/init-avatar.png",
        email: "",
        status: (user.status === "online" || user.status === "offline") ? user.status : "online",
        lastSeen: "local time",
      });
    },
  };
  const groupedEmoticons = Object.values(
    (message.emoticons ?? []).reduce<Record<number, { code: number; count: number; users: number[]; names: string[] }>>(
      (acc, item) => {
        if (!acc[item.code]) acc[item.code] = { code: item.code, count: 0, users: [], names: [] };
        if (typeof item.creator_id === "number" && !acc[item.code].users.includes(item.creator_id)) {
          acc[item.code].users.push(item.creator_id);
          const name = item.creator?.display_name ?? item.creator?.name ?? `User ${item.creator_id}`;
          acc[item.code].names.push(name);
        }
        acc[item.code].count = acc[item.code].users.length;
        return acc;
      },
      {},
    ),
  );

  const getCodeIcon = (code: number) => {
    // Quick-reaction codes from the toolbar
    if (code === 201) return "/images/MessageActionToolbar/check.png";
    if (code === 202) return "/images/MessageActionToolbar/eyes.png";
    if (code === 203) return "/images/MessageActionToolbar/reaction.png";
    const entry = emoticonByNumericCode(code);
    if (!entry) return null;
    return emoticonImagePath(entry);
  };

  const handleReactionClick = (code: number) => {
    toggleEmoticon({ message_id: message.id, code, channel_id: message.channel_id });
  };

  const handleStartEdit = useCallback(() => {
    setEditContent(message.content);
    setIsEditing(true);
  }, [message.content]);

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditContent(message.content);
  };

  const handleSaveEdit = () => {
    const trimmed = editContent.trim();
    if (!trimmed || trimmed === message.content) {
      handleCancelEdit();
      return;
    }
    editMessage({ id: message.id, content: trimmed, channel_id: message.channel_id });
    setIsEditing(false);
  };

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSaveEdit();
    }
    if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  const handleDelete = useCallback(() => {
    setShowDeleteConfirm(true);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    deleteMessage({ id: message.id, channel_id: message.channel_id });
    setShowDeleteConfirm(false);
  }, [message.id, message.channel_id, deleteMessage]);

  // Focus the textarea when edit mode opens
  useEffect(() => {
    if (isEditing && editInputRef.current) {
      const el = editInputRef.current;
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  }, [isEditing]);

  // Close selector on outside click
  useEffect(() => {
    if (!selectorOpen) return;
    const handler = (e: MouseEvent) => {
      if (
        selectorRef.current && !selectorRef.current.contains(e.target as Node) &&
        addBtnRef.current && !addBtnRef.current.contains(e.target as Node)
      ) {
        setSelectorOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [selectorOpen]);

  return (
    <>
      <div
        className={`relative px-5 flex gap-2 text-[var(--forground)] transition-colors ${isBookmarked
          ? "bg-[#e8f4fd] hover:bg-[#daeef9]"
          : isForwarded
            ? "bg-[rgba(0,0,0,0.04)] hover:bg-[rgba(0,0,0,0.07)]"
            : "hover:bg-[var(--dark-background)]"
          } ${isBookmarked ? "pt-5 pb-2" : "py-2"}`}
        onMouseOver={() => { if (!isToolbarActive && !isEditing) setMessageAction(true); }}
        onMouseLeave={() => { if (!isToolbarActive) setMessageAction(false); }}
      >
        {/* "Saved for later" badge — shown above the message when bookmarked */}
        {isBookmarked && (
          <div
            className="absolute -top-3 left-5 flex items-center gap-1 text-[11px] font-semibold text-[#1264a3] cursor-pointer select-none z-10"
            onClick={() => onToggleBookmark?.(message.id)}
            title="Remove from saved"
          >
            <svg className="w-3 h-3 fill-[#1264a3]" viewBox="0 0 24 24">
              <path d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2z" />
            </svg>
            Saved for later
          </div>
        )}
        <div className="mr-2 mt-0 relative shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarSrc}
            width={36}
            height={36}
            onClick={handleOpenSenderProfile}
            className="w-9 h-9 rounded object-cover flex items-center justify-center font-semibold cursor-pointer hover:opacity-80 transition-opacity"
            alt=""
          />
          <span
            className={`absolute -right-1 top-7.5 w-3 h-3 rounded-full border-2 border-white ${senderStatusDotClass(liveStatus)}`}
            title={liveStatus ?? "online"}
          />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span
              onClick={handleOpenSenderProfile}
              className="font-semibold text-[15px] text-[var(--foreground)] hover:underline cursor-pointer"
            >
              {creator}
            </span>
            <div className="relative group inline-block">
              <span className="text-xs cursor-pointer hover:underline">{time}</span>
              <div className="absolute left-1/2 -translate-x-1/2 -top-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 pointer-events-none z-50">
                <div className="bg-black text-(var(--foreground)) text-white text-[11px] px-2 py-1 rounded shadow-md whitespace-nowrap">{time}</div>
                <div className="w-2 h-2 bg-black rotate-45 mx-auto -mt-1"></div>
              </div>
            </div>
          </div>

          {/* Inline edit mode */}
          {isEditing ? (
            <div className="mt-1">
              <textarea
                ref={editInputRef}
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                onKeyDown={handleEditKeyDown}
                rows={2}
                className="w-full border border-[#1264a3] rounded px-3 py-2 text-sm resize-none outline-none focus:ring-1 focus:ring-[#1264a3] bg-white text-[#1d1c1d]"
              />
              <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                <span>Press <kbd className="bg-gray-100 border border-gray-300 rounded px-1">Enter</kbd> to save, <kbd className="bg-gray-100 border border-gray-300 rounded px-1">Esc</kbd> to cancel</span>
                <div className="ml-auto flex gap-2">
                  <button onClick={handleCancelEdit} className="px-3 py-1 rounded border border-gray-300 hover:bg-gray-100 text-[#1d1c1d] cursor-pointer">Cancel</button>
                  <button onClick={handleSaveEdit} className="px-3 py-1 rounded bg-[#007a5a] hover:bg-[#006649] text-white font-medium cursor-pointer">Save</button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <p className="font-medium px-1 rounded whitespace-pre-wrap">{renderMentions(message.content, members, mentionCallbacks)}</p>
              {message.files && message.files.length > 0 && (
                <div className="flex flex-col gap-2 mt-2">
                  {message.files.map((file) => (
                    <FileAttachment key={file.id} file={file} />
                  ))}
                </div>
              )}
              <div className="flex gap-1 flex-wrap mt-1">
                {groupedEmoticons.map((item) => {
                  const iconSrc = getCodeIcon(item.code);
                  const entry = emoticonByNumericCode(item.code);
                  const emojiName = entry ? `:${entry.code}:` : `:reaction_${item.code}:`;
                  const reactorLabel =
                    item.names.length === 0
                      ? "Someone"
                      : item.names.length === 1
                        ? item.names[0]
                        : item.names.length === 2
                          ? `${item.names[0]} and ${item.names[1]}`
                          : `${item.names.slice(0, -1).join(", ")} and ${item.names[item.names.length - 1]}`;

                  return (
                    <div key={item.code} className="relative group/reaction">
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none
                                      opacity-0 group-hover/reaction:opacity-100 transition-opacity duration-150 delay-200">
                        <div className="bg-[#1d1c1d] text-white rounded-lg px-4 py-3 shadow-xl flex flex-col items-center gap-1.5 min-w-[140px] max-w-[220px]">
                          {iconSrc && (
                            <img src={iconSrc} alt={emojiName} className="w-12 h-12 rounded-md object-contain bg-white p-1" />
                          )}
                          <p className="text-[13px] text-center leading-snug">
                            <span className="font-semibold">{reactorLabel}</span>
                            {" reacted with "}
                            <span className="font-semibold">{emojiName}</span>
                          </p>
                        </div>
                        {/* Arrow */}
                        <div className="w-2.5 h-2.5 bg-[#1d1c1d] rotate-45 mx-auto -mt-1.5" />
                      </div>

                      {/* Badge button */}
                      <button
                        onClick={() => handleReactionClick(item.code)}
                        className="flex justify-center items-center gap-1 px-2 h-6 border border-[var(--background)] bg-[var(--dark-background)] hover:bg-[var(--background)] rounded-[20px] cursor-pointer"
                      >
                        {iconSrc ? (
                          <img className="w-4 h-4 inline-block" src={iconSrc} alt="" />
                        ) : (
                          <span className="w-4 h-4 inline-block">🙂</span>
                        )}
                        <span className="text-[#1264A3] text-[12px]">{item.count}</span>
                      </button>
                    </div>
                  );
                })}
                {groupedEmoticons.length > 0 && (
                  <div className="relative">
                    <button
                      ref={addBtnRef}
                      onClick={() => setSelectorOpen((v) => !v)}
                      className="group flex justify-center items-center w-8 h-6 bg-[#d8d7d8] hover:bg-[#c4c3c4] rounded-[20px] transition cursor-pointer"
                    >
                      <MdOutlineAddReaction size={16} className="text-gray-500 group-hover:text-yellow-500 transition" />
                    </button>
                    {selectorOpen && (
                      <div
                        ref={selectorRef}
                        className="absolute bottom-full left-0 mb-2 z-[200]"
                      >
                        <EmoticonSelector
                          messageId={message.id}
                          onSelected={() => setSelectorOpen(false)}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
              {/* Thread preview bar — only for top-level channel messages */}
              {variant === "channel" && !message.parent_id && (() => {
                const preview = threadPreviewsByParent[message.id];
                if (!preview || preview.reply_count === 0) return null;
                return (
                  <ThreadPreviewBar
                    preview={preview}
                    onClick={() => openThread(message)}
                  />
                );
              })()}
            </div>
          )}
        </div>

        {messageAction && !isEditing && (
          <div className="absolute right-8 -top-5">
            <MessageActionToolbar
              setToolbarActive={setIsToolbarActive}
              onReplyInThread={() => openThread(message)}
              messageId={message.id}
              messageSenderId={message.sender_id}
              messageChannelId={message.channel_id}
              hideThreadAction={hideThreadAction}
              onEditMessage={handleStartEdit}
              onDeleteMessage={handleDelete}
              isBookmarked={isBookmarked}
              onToggleBookmark={() => onToggleBookmark?.(message.id)}
              onForward={() => setShowForward(true)}
              isPrivileged={isPrivileged}
            />
          </div>
        )}
      </div>

      {/* Mention hover card — rendered in a portal to escape overflow clipping */}
      {hoveredMention && typeof window !== "undefined" && createPortal(
        <MentionHoverCard
          user={hoveredMention.user}
          anchorRect={hoveredMention.rect}
          onClose={() => setHoveredMention(null)}
          onMouseEnter={() => {
            if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
          }}
          onMouseLeave={() => {
            closeTimerRef.current = setTimeout(() => setHoveredMention(null), 120);
          }}
          onViewProfile={() => {
            mentionCallbacks.onClick(hoveredMention.user);
          }}
        />,
        document.body
      )}

      {showForward && (
        <ForwardMessageModal
          open={showForward}
          onClose={() => setShowForward(false)}
          messageContent={message.content}
          senderName={creator}
        />
      )}

      {/* Delete confirmation dialog */}
      {showDeleteConfirm && typeof window !== "undefined" && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40"
          onMouseDown={(e) => { if (e.target === e.currentTarget) setShowDeleteConfirm(false); }}
        >
          <div className="bg-white rounded-xl shadow-2xl w-[440px] max-w-[95vw] overflow-hidden">
            <div className="px-6 pt-5 pb-4 border-b border-gray-200">
              <h3 className="text-[17px] font-bold text-[#1d1c1d]">Delete message?</h3>
            </div>
            {/* Message preview */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <div className="flex items-start gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatarSrc} alt="" className="w-8 h-8 rounded object-cover shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="text-sm font-semibold text-[#1d1c1d]">{creator}</span>
                  <p className="text-sm text-gray-600 mt-0.5 line-clamp-3 whitespace-pre-wrap break-words">{message.content}</p>
                </div>
              </div>
            </div>
            <div className="px-6 py-4">
              <p className="text-sm text-gray-500 mb-4">This cannot be undone.</p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-4 py-2 rounded-md border border-gray-300 text-sm font-medium text-[#1d1c1d] hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="px-4 py-2 rounded-md bg-[#e01e5a] hover:bg-[#c41a4e] text-white text-sm font-medium transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export default MessageItem;
