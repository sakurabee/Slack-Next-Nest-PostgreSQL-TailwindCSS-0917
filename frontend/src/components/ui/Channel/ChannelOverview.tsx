"use client";

import React from "react";
import Image from "next/image";
import { useChannel } from "@/hooks/useChannel";

const actions = [
    {
        title: "Add people to channel",
        image: "/channel overview/Add people.png",
        bgClass: "bg-[#f9edff]", // ✅ Tailwind custom color
        people: "h-[136.531px] w-[156px] pt-0 pr-4 pb-2 pl-3"
    },
    {
        title: "Add channel description",
        image: "/channel overview/Add channel.png",
        bgClass: "bg-[#c5f6f7]",
        channel: "block min-w-[180px] -mb-4 -mx-3 text-[rgb(29,28,29)] text-[15px] font-normal leading-[22px] m-[0_-12px_-16px] overflow-clip text-left"
    },
    {
        title: "Send emails to channel",
        image: "/channel overview/Send email.png",
        bgClass: "bg-[#fde2be]",
        email: "h-[111.031px] w-[156px] mb-3 pr-5"
    },
    {
        title: "Pick a template",
        image: "/channel overview/Picture template.png",
        bgClass: "bg-[#D0F6D7]",
        channel: "pl-[20px]"

    },
];

export default function ChannelOverview() {
    const { currentChannelTitle } = useChannel();
    const channelName = currentChannelTitle ?? "channel";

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
                {/* grid grid-cols-2 */}
                {/* Cards */}
                <div className="mt-6 flex  md:grid-cols-4 gap-2">
                    {actions.map((item, index) => (
                        <div
                            key={index}
                            className=
                            {`cursor-pointer
                            ${item.bgClass}
                            flex flex-col justify-between w-45 h-[230.203px] p-4 px-3 rounded-xl 
                            shadow-[0_0_0_1px_rgba(29,28,29,0.13),0_4px_12px_0_rgba(0,0,0,0.08)] 
                            text-[rgb(29,28,29)] text-[15px] font-normal leading-5.5 
                            overflow-hidden relative text-left 
                            hover:-translate-y-1.25 
                            hover:transition-transform duration-0.3s
                            hover:shadow-gray-400/50

                `}
                        >
                            <p className="text-[15px]  font-700 font-semibold flex tracking-tighter  text-left ">
                                {item.title}
                            </p>
                            <div className="w-full  " suppressHydrationWarning>
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    width={110}
                                    height={120}
                                    className={`${item.email} ${item.channel} ${item.people} ${item.channel} w-[136.532px]  items-center justify-center`}
                                    suppressHydrationWarning
                                />
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}