"use client";

// RJC

import React from "react";
import Image from "next/image";
import { useChannel } from "@/hooks/useChannel";


export default function ChannelOverview() {

    const { currentChannelTitle } = useChannel();
    const channelName = currentChannelTitle ?? "channel";

    const channelInfo = {
        creator: "Midas",
        createdAt: "March 19th",
        channel: channelName,
    }

    return (
        <div className="p-5 font-sans text-[var(--foreground)]">
            <div className="w-full max-w-350">
                <h1 className="text-[29px] font-bold leading-none tracking-[-0.02em]">
                    # {channelInfo.channel}
                </h1>

                <div className="mt-3 flex items-center gap-1 text-[18px] leading-6 text-[var(--foreground)]">
                    <span className="rounded bg-[var(--dark-background)] px-1 py-px text-[#1264a3] hover:bg-[#cce3f5] cursor-pointer">
                        @{channelInfo.creator}
                    </span>
                    <span>
                        created this channel on {channelInfo.createdAt}. This is the very
                        beginning of the
                    </span>
                    <span className="font-semibold"># {channelInfo.channel}</span>
                    <span>channel.</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                    <button className="flex h-6 items-center rounded-md border border-[#cfcfcf] bg-(var(--background)) px-4 text-[14px] font-medium text-[var(--foreground)] hover:bg-[var(--dark-background)]">
                        <Image
                            className="mr-2 text-[13px]"
                            src="/add_people.svg"
                            alt="add_people"
                            width={15}
                            height={15}
                        />
                        Add People to Channel
                    </button>

                    <button className="flex h-6 items-center rounded-md border border-[#cfcfcf] bg-(var(--background)) px-4 text-[14px] font-medium text-[var(--foreground)] hover:bg-[var(--dark-background)]">
                        <Image
                            className="mr-2 text-[13px]"
                            src="/add_desc.svg"
                            alt="add_desc"
                            width={15}
                            height={15}
                        />
                        Add Description
                    </button>

                    <button className="flex h-6 items-center rounded-md border border-[#cfcfcf] bg-[var(--background)] px-4 text-[14px] font-medium text-[var(--foreground)] hover:bg-[var(--dark-background)]">
                        <Image
                            className="mr-2 text-[13px]"
                            src="/send_email.svg"
                            alt="send_email"
                            width={15}
                            height={15}
                        />
                        Send Emails to Channel
                    </button>

                    <button className="flex h-6 items-center rounded-md border border-[#cfcfcf] bg-[var(--background)] px-4 text-[14px] font-medium text-[var(--foreground)] hover:bg-[var(--dark-background)]">
                        <Image
                            className="mr-2 text-[13px]"
                            src="/pick_temp.svg"
                            alt="pick_temp"
                            width={15}
                            height={15}
                        />
                        Pick a Template
                    </button>
                </div>

            </div>
        </div>
    );
}
