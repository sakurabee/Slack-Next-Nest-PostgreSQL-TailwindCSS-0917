import { MoreVertical, Bookmark } from "lucide-react";
import { resolveMediaUrl } from "@/lib/utils";
// @author:Ra IlGwons
type Props = {
  name: string;
  message: string;
  time: string;
  avatar?: string | null;
  online?: boolean;
  isTyping?: boolean;
  highlight?: boolean;
  onClick?: () => void;
};

export default function DirectMessageItem({
  name,
  message,
  time,
  avatar,
  online,
  isTyping,
  highlight = false,
  onClick,
}: Props) {
  const avatarSrc = resolveMediaUrl(avatar) ?? "/sidebar/init-avatar.png";

  return (
    <div
      className="group flex items-start gap-3 px-4 py-3 border-b border-[#E2E2E2] hover:bg-gray-50 cursor-pointer relative"
      onClick={onClick}
    >
      {/* Avatar */}
      <div className="relative shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatarSrc}
          alt={name}
          width={40}
          height={40}
          className="w-10 h-10 rounded-md object-cover"
        />
        {online && (
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Top row */}
        <div className="flex justify-between items-center">
          <p className="text-sm font-semibold text-gray-900">{name}</p>
          <div className="flex items-center gap-2 text-xs">
            <span className={highlight ? "text-red-500 font-semibold" : "text-[#613861]"}>{time}</span>
          </div>
        </div>
        {/* Message */}
        <p className="text-sm text-gray-500 truncate">
          {isTyping ? <em>typing…</em> : message}
        </p>
      </div>

      {/* Hover actions */}
      {/* <div className="absolute right-3 top-3 hidden group-hover:flex items-center gap-2 bg-white border border-gray-200 rounded-md px-2 py-1 shadow-md">
        <Bookmark size={16} className="text-gray-500" />
        <MoreVertical size={16} className="text-gray-500" />
      </div> */}
    </div>
  );
}