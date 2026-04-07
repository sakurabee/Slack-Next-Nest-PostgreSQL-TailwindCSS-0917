// app/components/ChannelOverview.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useChannel } from "@/hooks/useChannel";
import { actioncard } from "@/temp/actioncard";
import AddPeopleModal from "@/components/ui/Channel/Card/AddPeopleModal";
import AddDescriptionModal from "./Card/AddDescriptionModal";
import SendEmailModal from "./Card/SendEmailModal";
import TemplateModal from "@/components/templates/TemplateModal"; // Make sure this path is correct

export default function ChannelOverview() {
    const { currentChannelTitle, channels, currentChannel } = useChannel();
    const channelName = currentChannelTitle ?? "channel";
    const currentCh = channels.find((c) => c.id === currentChannel);
    const isPrivate = currentCh?.is_private ?? false;
    const [openModal, setOpenModal] = useState<string | null>(null);
    console.log(setOpenModal);

    return (
        <div className="p-6 font-sans text-foreground">
            <div className="w-full max-w-225">
                {/* Header */}
                <h1 className="text-[28px] font-bold tracking-tight flex items-center gap-1">
                    {isPrivate ? (
                        <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z" />
                        </svg>
                    ) : (
                        <span>#</span>
                    )}
                    {channelName}
                </h1>

                <p className="mt-2 text-[16px] text-gray-600">
                    This is the very beginning of the channel.
                </p>

                {/* Cards */}
                <div className="mt-6 flex md:grid-cols-4 gap-5">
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
                                else if (item.id === "template") {  // ADD THIS CONDITION
                                    setOpenModal("template");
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

            {openModal === "template" && (
                <TemplateModal 
                    onClose={() => setOpenModal(null)}
                />
            )}
        </div>
    );
}