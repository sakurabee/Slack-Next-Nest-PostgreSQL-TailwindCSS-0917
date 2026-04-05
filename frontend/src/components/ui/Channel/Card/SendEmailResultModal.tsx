"use client";

import React, { useState } from "react";
import EmailHelpModal from "./EmailHelpModal";
import Image from "next/image";
interface SendEmailResultModalProps {
    onClose: () => void;
    onBack: () => void;
}

export default function SendEmailResultModal({
    onClose,
    onBack,
}: SendEmailResultModalProps) {
    const email =
        "task-news-aaaaxtbuypyqbmn3p...@midas-djo6038.slack.com";

    const handleCopy = async () => {
        await navigator.clipboard.writeText(email);
        alert("Copied!");
    };
    const [showHelp, setShowHelp] = useState(false);
    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40">
            <div className="w-[580px] h-[248px] bg-white rounded-[10px] shadow-xl py-[20px] px-[28px] relative">

                {/* Close */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl"
                >
                    ×
                </button>

                <div className="gap">
                    {/* Header */}
                    <div className="flex items-center">
                        <h2 className="text-[22px] font-bold leading-[30px]">
                            Send emails to task-news
                        </h2>

                        <span className="bg-[rgb(131,56,138)] border-0 text-white text-[12px] font-bold h-4 mt-1 ml-2 leading-3 opacity-100 overflow-visible p-[2px_3px] static text-center w-[30.7344px] rounded ml-1 mb-2">
                            PRO
                        </span>
                    </div>

                    {/* Description */}
                    <p className="mt-4.5 text-black text-[15px] leading-5">
                        Emails sent to this email address will be posted in the task-news
                        channel.
                    </p>
                </div>
                <button
                    className=" text-blue-600 cursor-pointer ext-[15px] hover:underline"
                    onClick={() => setShowHelp(true)}
                >
                    How to use this address.

                </button>

                {/* Email Box */}
                <div className="mt-4 flex items-center gap-3">
                    <div className="flex-1 border rounded-md px-3 py-2 text-sm text-gray-700 bg-gray-50 truncate">
                        {email}
                    </div>

                    <button
                        onClick={handleCopy}
                        className="bg-[rgb(0,122,90)] hover:bg-[rgb(1,110,81)] text-white px-4 py-2 rounded-md text-sm font-medium"
                    >
                        Copy
                    </button>
                </div>

                {/* Actions */}
                <div className="mt-4 flex items-center gap-4 text-sm">
                    <button className="text-blue-600 hover:underline flex items-center gap-1">
                        
                        <Image 
                        src="/Pen.svg"
                        alt="pen"
                        width={15}
                        height={15}
                        className="mr-2"
                        /> 
                           <p>
                            Customize Email Appearance
                            </p> 
                    </button>

                    <button className="text-blue-600 hover:underline flex items-center gap-1">
                        <Image 
                        src="/Empty.png"
                        alt="empty"
                        width={20}
                        height={20}
                        className="mr-2"
                        /> 
                         Delete Address
                    </button>
                </div>
            </div>
            {showHelp && (
                <EmailHelpModal
                    onClose={onClose}
                    onBack={() => setShowHelp(false)}
                />
            )}
        </div>
    );
}