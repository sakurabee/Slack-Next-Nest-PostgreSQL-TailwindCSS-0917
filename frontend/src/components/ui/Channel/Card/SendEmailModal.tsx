"use client";

import React, { useState } from "react";
import EmailHelpModal from "./EmailHelpModal";
import SendEmailResultModal from "./SendEmailResultModal";

interface SendEmailModalProps {
  onClose: () => void;
}

export default function SendEmailModal({ onClose }: SendEmailModalProps) {
  const [showHelp, setShowHelp] = useState(false);
  const [showResult, setShowResult] = useState(false);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      {/* Modal Box */}
      <div className="w-145 bg-white rounded-[10px] shadow-xl p-6 relative">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-6 cursor-pointer text-gray-500 hover:text-black text-4xl"
        >
          ×
        </button>

        {/* Header */}
        <div className="flex ">

          <h2 className="text-[22px] font-bold h-10 font-[sans-serif] leading-[30.0003px]">
            Send emails to task-news{" "}
          </h2>
          <span className="bg-[rgb(131,56,138)] border-0 text-white text-[12px] font-bold h-4 mt-1 ml-2 leading-3 opacity-100 overflow-visible p-[2px_3px] static text-center w-[30.7344px] rounded ml-1 mb-2">
            PRO
          </span>
        </div>

        {/* Description */}
        <p className="mt-3 text-gray-900 text-[15px] font-normal leading-5">
          Emails sent to this email address will be posted in the task-news
          channel.
        </p>

        {/* Link */}
        <button
          className="mt-2 text-blue-600 cursor-pointer ext-[15px] hover:underline"
          onClick={() => setShowHelp(true)}
        >
          How to use this address.

        </button>

        {/* Action Button */}
        <div className="mt-6 flex justify-end">
          <button
            className="bg-[rgb(0,122,90)] cursor-pointer hover:bg-[rgb(1,110,81)] text-white px-4 py-2 rounded-md font-medium"
            onClick={() => setShowResult(true)}
          >
            Get Email Address
          </button>
        </div>
      </div>
      {showHelp && (
        <EmailHelpModal
          onClose={onClose}
          onBack={() => setShowHelp(false)}
        />
      )}
      {showResult && (
        <SendEmailResultModal
          onClose={onClose}
          onBack={() => setShowResult(false)}
        />
      )}
    </div>
  );
}