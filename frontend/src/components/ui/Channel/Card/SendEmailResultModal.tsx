"use client";

import React from "react";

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

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40">
      <div className="w-[600px] bg-white rounded-[10px] shadow-xl p-6 relative">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl"
        >
          ×
        </button>

        {/* Header */}
        <div className="flex items-center">
          <h2 className="text-[22px] font-bold leading-[30px]">
            Send emails to task-news
          </h2>

          <span className="ml-2 bg-[rgb(131,56,138)] text-white text-[12px] font-bold px-1.5 py-[2px] rounded">
            PRO
          </span>
        </div>

        {/* Description */}
        <p className="mt-3 text-gray-900 text-[15px] leading-5">
          Emails sent to this email address will be posted in the task-news
          channel.
        </p>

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
            ✏️ Customize Email Appearance
          </button>

          <button className="text-red-600 hover:underline flex items-center gap-1">
            🗑 Delete Address
          </button>
        </div>
      </div>
    </div>
  );
}