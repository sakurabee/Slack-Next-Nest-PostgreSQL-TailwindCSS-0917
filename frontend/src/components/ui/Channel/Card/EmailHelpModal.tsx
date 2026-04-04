"use client";

import Image from "next/image";
import React from "react";

interface EmailHelpModalProps {
    onClose: () => void;
    onBack: () => void;
}

export default function EmailHelpModal({
    onClose,
    onBack,
}: EmailHelpModalProps) {
    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40">
            {/* Modal */}
            <div className="w-145 h-146 bg-white rounded-[8px] shadow-xl flex flex-col overflow-hidden">

                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 h-17.5 bg-white">
                    <div className="flex items-center ">
                        {/* Back Arrow */}
                        <button
                            onClick={onBack}
                            className="text-2xl text-gray-200 hover:text-black"
                        >
                            <Image
                                src="/leftsimbol.svg"
                                alt="back"
                                width={20}
                                height={20}
                                className="mr-2"
                            />
                        </button>

                        <h2 className="text-[22px] font-bold">
                            How to use this address
                        </h2>
                    </div>

                    {/* Close */}
                    <button
                        onClick={onClose}
                        className="text-4xl mb-2 h-14 w-12 text-gray-600 hover:text-black"
                    >
                        ×
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 px-8 py-7 tracking-normal bg-[#fef4ea] text-[15px] leading-5.5  text-[rgb(0,0,0)]">
                    <p>
                        Keep all your work communication in one place. Use this address to
                        send individual emails directly to task-news or set up
                        automatic email forwarding from providers like{" "}
                        <span className="text-blue-600 hover:border-b cursor-pointer">Gmail</span> and{" "}
                        <span className="text-blue-600 hover:border-b cursor-pointer pb-0">Outlook</span> so incoming emails —
                        like alerts or results from a contact form on your website — arrive
                        straight to task-news.
                    </p>
                </div>

                {/* Footer */}
                <div className="px-6 py-4 h-21 text-4 text-gray-600 flex items-center gap-1 font-normal">
                    <span>ⓘ</span>
                    <button className="hover:underline tracking-tight">
                        Learn more about sending emails to Slack
                    </button>
                </div>
            </div>
        </div>
    );
}