"use client";

import Image from "next/image";

export default function ChannelDirectEmpty() {
  return (
    <div className="flex flex-col text-center px-6 text-gray-300">
      <div className="flex flex-col gap-1 items-center">
        <Image
          src="/images/channel/channeldirectempty.png"
          alt="empty"
          width={32}
          height={32}
        />
        <p className="text-mist-950 py-1 text-lg font-semibold">No unread activity</p>
        <p className="text-sm text-mist-900">Isn't that nice?</p>
        <button className="text-[#3864AC] text-sm hover:underline">
          Show all DMs
        </button>
      </div>
    </div>
  );
}
