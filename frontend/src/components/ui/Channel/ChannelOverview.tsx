// app/components/ChannelOverview.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useChannel } from "@/hooks/useChannel";
import { actioncard } from "@/temp/actioncard";
import AddPeopleModal from "@/components/ui/Channel/Card/AddPeopleModal";
import AddDescriptionModal from "./Card/AddDescriptionModal";
import SendEmailModal from "./Card/SendEmailModal";

export default function ChannelOverview() {
    const { currentChannelTitle } = useChannel();
    const channelName = currentChannelTitle ?? "channel";
    const [openModal, setOpenModal] = useState<string | null>(null);
    console.log(setOpenModal);

    return (
        <div className="p-6 font-sans text-foreground">
            <div className="w-full max-w-225">
                {/* Header */}
                <h1 className="text-[28px] font-bold tracking-tight">
                    # {channelName}
                </h1>

                <p className="mt-2 text-[16px] text-gray-600">
                    This is the very beginning of the channel.
                </p>

                {/* Cards */}
                <div className="mt-6 flex md:grid-cols-4 gap-2">
                    {actioncard.map((item, index) => (
                        <div
                            key={index}
                            className={`
                                cursor-pointer
                                ${item.bgClass}
                                flex flex-col justify-between w-45 h-[230.203px] p-4 px-3 rounded-xl 
                                shadow-[0_0_0_1px_rgba(29,28,29,0.13),0_4px_12px_0_rgba(0,0,0,0.08)] 
                                text-[rgb(29,28,29)] text-[15px] font-normal leading-5.5 
                                overflow-hidden relative text-left 
                                hover:-translate-y-1.25 
                                hover:transition-transform duration-0.3s
                                hover:shadow-gray-400/50
                            `}
                            onClick={() => {
                                if (item.id === "people") {
                                    setOpenModal("people");
                                }
                                else if (item.id === "description") {
                                    setOpenModal("description");
                                }
                                else if (item.id === "email") {
                                    setOpenModal("email");
                                }

                            }}
                        >
                            <p className="text-[15px] font-700 font-semibold flex tracking-tighter text-left">
                                {item.title}
                            </p>
                            <div className="w-full" suppressHydrationWarning>
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    width={110}
                                    height={120}
                                    className={`${item.email} ${item.channel} ${item.people} ${item.channel} w-[136.532px] items-center justify-center`}
                                    suppressHydrationWarning
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal Rendering */}
            {openModal === "people" && (
                <AddPeopleModal onClose={() => setOpenModal(null)} />
            )}

            {openModal === "description" && (
                <AddDescriptionModal onClose={() => setOpenModal(null)} />
            )}

            {openModal === "email" && (
                <SendEmailModal onClose={() => setOpenModal(null)} />
            )}
        </div>
    );
}