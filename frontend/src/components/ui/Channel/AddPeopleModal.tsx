"use client";

import React, { useState, useEffect } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddPeopleModal({ isOpen, onClose }: Props) {
  const [option, setOption] = useState("existing");

  // ESC key close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-[520px] bg-white rounded-xl shadow-xl p-6 transition-all duration-200 scale-100">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black text-lg"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-[20px] font-semibold text-gray-900">
          Anyone you add will be able to see all of the channel’s contents
        </h2>

        {/* Description */}
        <p className="mt-3 text-[14px] text-gray-600 leading-relaxed">
          New members will be able to see all of <b>task-news</b>’s history,
          including any files that have been shared in the channel. If you’d
          like, you can create a new channel instead.
        </p>

        {/* Options */}
        <div className="mt-5 space-y-4">

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="radio"
              checked={option === "existing"}
              onChange={() => setOption("existing")}
              className="mt-1 accent-blue-600"
            />
            <div>
              <p className="font-medium text-gray-900">
                Add to task-news
              </p>
              <p className="text-sm text-gray-500">
                Add new members to the existing channel
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="radio"
              checked={option === "new"}
              onChange={() => setOption("new")}
              className="mt-1 accent-blue-600"
            />
            <div>
              <p className="font-medium text-gray-900">
                Create a new channel
              </p>
              <p className="text-sm text-gray-500">
                Slack will archive the existing channel and automatically
                invite all of its members to a new channel.
              </p>
            </div>
          </label>

        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md border text-gray-700 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 transition">
            Continue
          </button>
        </div>

      </div>
    </div>
  );
}