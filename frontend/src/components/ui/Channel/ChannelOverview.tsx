"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useChannel } from "@/hooks/useChannel";
import AddPeopleModal from "./AddPeopleModal";

const actions = [
  {
    id: "people",
    title: "Add people to channel",
    image: "/channel overview/Add people.png",
    bgClass: "bg-[#f9edff]",
  },
  {
    id: "description",
    title: "Add channel description",
    image: "/channel overview/Add channel.png",
    bgClass: "bg-[#c5f6f7]",
  },
  {
    id: "email",
    title: "Send emails to channel",
    image: "/channel overview/Send email.png",
    bgClass: "bg-[#fde2be]",
  },
  {
    id: "template",
    title: "Pick a template",
    image: "/channel overview/Picture template.png",
    bgClass: "bg-[#D0F6D7]",
  },
];

export default function ChannelOverview() {
  const { currentChannelTitle } = useChannel();
  const channelName = currentChannelTitle ?? "channel";

  const [openModal, setOpenModal] = useState(false);

  const handleClick = (id: string) => {
    if (id === "people") {
      setOpenModal(true); // ✅ open modal only for this
    }
  };

  return (
    <div className="p-6 font-sans text-[var(--foreground)]">
      <div className="w-full max-w-[900px]">

        {/* Header */}
        <h1 className="text-[28px] font-bold tracking-tight">
          # {channelName}
        </h1>

        <p className="mt-2 text-[16px] text-gray-600">
          This is the very beginning of the channel.
        </p>

        {/* Cards */}
        <div className="mt-6 flex gap-3">
          {actions.map((item) => (
            <div
              key={item.id}
              onClick={() => handleClick(item.id)}
              className={`
                cursor-pointer
                ${item.bgClass}
                flex flex-col justify-between
                w-[200px] h-[230px]
                p-4 rounded-xl
                shadow-[0_0_0_1px_rgba(29,28,29,0.13),0_4px_12px_rgba(0,0,0,0.08)]
                hover:-translate-y-1
                transition
              `}
            >
              <p className="text-[15px] font-semibold tracking-tight">
                {item.title}
              </p>

              <div className="flex justify-center items-center">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={120}
                  height={120}
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        <AddPeopleModal
          isOpen={openModal}
          onClose={() => setOpenModal(false)}
        />

      </div>
    </div>
  );
}