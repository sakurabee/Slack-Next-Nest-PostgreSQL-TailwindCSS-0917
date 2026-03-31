"use client";

import { useState } from "react";
import MessageActionToolbar from "@/components/ui/Message/MessageActionToolbar";
import { MdOutlineAddReaction } from "react-icons/md";
import { ChannelMessage } from "@/types/message";
import { useMessage } from "@/hooks/useMessage";
import { emoticonByNumericCode, emoticonImagePath } from "@/temp/emoticonCatalog";
import { resolveMediaUrl } from "@/lib/assetUrl";

type MessageItemProps = {
  message: ChannelMessage;
  /** When `thread`, nested threads are disabled and the thread action is hidden. */
  variant?: "channel" | "thread";
};

function senderStatusDotClass(status?: string) {
  switch (status) {
    case "away":
      return "bg-amber-400";
    case "busy":
      return "bg-red-500";
    case "offline":
      return "bg-gray-400";
    default:
      return "bg-emerald-500";
  }
}

const MessageItem = ({ message, variant = "channel" }: MessageItemProps) => {
  const [messageAction, setMessageAction] = useState(false);
  const [isToolbarActive, setIsToolbarActive] = useState(false);
  const { openThread, toggleEmoticon } = useMessage();
  const sender = message.sender ?? message.user;
  const creator =
    sender?.display_name ?? sender?.name ?? sender?.username ?? "Unknown";
  const avatarSrc =
    resolveMediaUrl(sender?.avatar) ?? "/init-avatar.png";
  const hideThreadAction =
    variant === "thread" || message.parent_id != null;
  const time = message.created_at
    ? new Date(message.created_at).toLocaleString()
    : "";
  const groupedEmoticons = Object.values(
    (message.emoticons ?? []).reduce<Record<number, { code: number; count: number; users: number[] }>>(
      (acc, item) => {
        if (!acc[item.code]) {
          acc[item.code] = { code: item.code, count: 0, users: [] };
        }
        if (typeof item.creator_id === "number" && !acc[item.code].users.includes(item.creator_id)) {
          acc[item.code].users.push(item.creator_id);
        }
        acc[item.code].count = acc[item.code].users.length;
        return acc;
      },
      {},
    ),
  );

  const getCodeIcon = (code: number) => {
    const entry = emoticonByNumericCode(code);
    if (!entry) return null;
    return emoticonImagePath(entry);
  };

  const handleReactionClick = (code: number) => {
    toggleEmoticon({ message_id: message.id, code, channel_id: message.channel_id });
  };

  return (
    <>
      <div
        className="relative px-5 py-2 flex gap-2 hover:bg-[var(--dark-background)] text-[var(--forground)]"
        onMouseOver={() => {
          if (!isToolbarActive) {
            setMessageAction(true);
          }
        }}
        onMouseLeave={() => {
          if (!isToolbarActive) {
            setMessageAction(false);
          }
        }}
      >
        <div className="mr-2 mt-0 relative shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarSrc}
            width={36}
            height={36}
            className="w-9 h-9 rounded object-cover flex items-center justify-center font-semibold"
            alt=""
          />
          <span
            className={`absolute -right-1 top-7.5 w-3 h-3 rounded-full border-2 border-white ${senderStatusDotClass(sender?.status)}`}
            title={sender?.status ?? "online"}
          />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[15px] text-[var(--foreground)] hover:underline cursor-pointer">
              {creator}
            </span>

            {/* Time with Tooltip */}
            <div className="relative group inline-block">
              <span className="text-xs cursor-pointer hover:underline">
                {time}
              </span>

              <div className="absolute left-1/2 -translate-x-1/2 -top-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 pointer-events-none z-50">
                <div className="bg-black text-(var(--foreground)) text-[11px] px-2 py-1 rounded shadow-md whitespace-nowrap">
                  {time}
                </div>
                <div className="w-2 h-2 bg-black rotate-45 mx-auto -mt-1"></div>
              </div>
            </div>
          </div>
          <div>
            <p className="font-medium px-1 rounded whitespace-pre-wrap">{message.content}</p>
            {/* Attached files */}
            {message.files && message.files.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-1">
                {message.files.map((file) => {
                  const isImage = file.mime_type?.startsWith("image/");
                  return (
                    <div key={file.id} className="border border-gray-200 rounded-lg overflow-hidden max-w-[240px]">
                      {isImage && file.url ? (
                        <img
                          src={file.url}
                          alt={file.name ?? "attachment"}
                          className="max-w-full max-h-48 object-contain"
                        />
                      ) : (
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-3 py-2 text-sm text-[#1264a3] hover:underline bg-[#f8f8f8]"
                        >
                          <span>📎</span>
                          <span className="truncate max-w-[180px]">{file.name ?? "file"}</span>
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            <div className="flex gap-1">
              {groupedEmoticons.map((item) => (
                <button
                  key={item.code}
                  onClick={() => handleReactionClick(item.code)}
                  className="flex justify-center items-center w-[42.97px] h-6  border-1 border-[var(--background)] bg-[var(--dark-background)] hover:bg-[var(--background)] rounded-[20px] "
                >
                  <div>
                    {getCodeIcon(item.code) ? (
                      <img className="w-4 h-4 inline-block" src={getCodeIcon(item.code)!} alt="" />
                    ) : (
                      <span className="w-4 h-4 inline-block">🙂</span>
                    )}
                    <span className="text-[#1264A3] text-[12px]">
                      {item.count}
                    </span>
                  </div>
                </button>
              ))}
              {groupedEmoticons.length > 0 && (
                <button className="group flex justify-center items-center w-8 h-6 bg-[#d8d7d8] rounded-[20px]">
                  <MdOutlineAddReaction
                    size={16}
                    className="text-gray-500 group-hover:text-yellow-400 transition"
                  />
                </button>
              )}
            </div>
          </div>
        </div>
        {messageAction && (
          <div className="absolute right-8 -top-5">
            <MessageActionToolbar
              setToolbarActive={setIsToolbarActive}
              onReplyInThread={() => openThread(message)}
              messageId={message.id}
              hideThreadAction={hideThreadAction}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default MessageItem;
