import Image from "next/image";
import { MoreVertical, Bookmark, Pencil } from "lucide-react";
// @author:Ra IlGwons
type Props = {
  name: string;
  message: string;
  time: string;
  avatar: string;
  online?: boolean;
  isTyping?: boolean;
};

export default function DirectMessageItem({
  name,
  message,
  time,
  avatar,
  online,
  isTyping,
}: Props) {
  return (
    <div className="group flex items-start gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer relative">

      {/* Avatar */}
      <div className="relative">
        <Image
          src={avatar}
          alt={name}
          width={40}
          height={40}
          className="rounded-md"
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

          <div className="flex items-center gap-2 text-gray-400 text-xs">
            {isTyping && <Pencil size={14} />}
            <span>{time}</span>
          </div>
        </div>

        {/* Message */}
        <p className="text-sm text-gray-500 truncate h-[40px]">
          {message}
        </p>
      </div>

      {/* Hover actions */}
      <div className="absolute right-3 top-3 hidden group-hover:flex items-center gap-2 bg-white border border-gray-200 rounded-md px-2 py-1 shadow-md">
        <Bookmark size={16} className="text-gray-500" />
        <MoreVertical size={16} className="text-gray-500" />
      </div>
    </div>
  );
}