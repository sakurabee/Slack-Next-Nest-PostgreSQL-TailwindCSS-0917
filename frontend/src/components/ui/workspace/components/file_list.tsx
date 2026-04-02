"use client";

import Image from "next/image";
import { faStar, faEllipsisV, faFile } from "@fortawesome/free-solid-svg-icons";
import ToolbarIconButton from "./toolbar_IconButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

type FileItemProps = {
  title: string;
  user: string;
  meta: string;
  active?: boolean;
  avatarUrl?: string;
  height?: string;

  onClick?: () => void;
};

export default function FileItem({
  title,
  user,
  meta,
  avatarUrl,
  active,
  height = "h-[64px]",
  onClick,
}: FileItemProps) {
     const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
        onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`w-full ${height} flex items-center justify-between
        px-[12px] hover:bg-[#222529] transition-all
        duration-[120ms] cursor-pointer border-[1px] border-[#767676]
      `}
    >
      <div className="flex items-center gap-[10px]">
        <div className=" w-[40px] h-[40px] rounded-[8px] bg-[#36c5f0]
          flex items-center justify-center text-[#ffffff] text-[18px]
        ">
          <FontAwesomeIcon icon={faFile} />
        </div>
        <div className="flex flex-col justify-center">
          <div className="text-[#ffffff] text-[14px] font-[500]">
            {title}
          </div>
          <div className="text-[#9ca3af] text-[12px]">
            {user} · { hovered ? "open file" : meta}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-[12px]">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt="avatar"
            width={28}
            height={28}
            className="rounded-[6px] object-cover"
          />
        ) : (
          <div className="w-[28px] h-[28px] rounded-[6px] bg-[#3f3f3f]
          " />
        )}
        <ToolbarIconButton icon={faStar} />
        <ToolbarIconButton icon={faEllipsisV} />
      </div>
    </div>
  );
}