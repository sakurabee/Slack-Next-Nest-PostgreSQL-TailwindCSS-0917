"use client";

// DKH

import { FaArrowRight } from "react-icons/fa";

export const WorkspaceCard = () => {
  return (
    <div className="absolute w-full h-fit content-start max-w-3xl mx-auto rounded-2xl bg-white shadow-lg overflow-hidden z-10">

      {/* Header */}
      <div className="border-b border-b-gray-300 text-[14px] pt-4 px-6 font-sans">
        <button className="text-sm font-semibold border-[#4A154B] pb-1 cursor-pointer border-b-2 border-b-fuchsia-900">
          Workspaces
        </button>
      </div>

      {/* Body */}
      <div className="p-4 h-[217px] shadow-sm">
        <p className="text-sm text-gray-500 pl-2 pb-2 text-[15px] font-bold">Ready to launch</p>

        {/* Workspace Item */}
        <a
          href="/auth/login"
          className="group flex items-center justify-between rounded-xl p-2 hover:bg-gray-100 transition"
        >
          <div className="flex items-center gap-4">
            <img
              src="/ava_road.jpg"
              alt=""
              className="w-[52px] h-[52px] rounded-2xl"
            />

            {/* Workspace Info */}
            <div>
              <h4 className="font-semibold text-gray-900 text-lg group-hover:text-blue-900 transition">
                MIDAS
              </h4>

              <p className="text-sm text-black flex items-center gap-2 group-hover:text-blue-900 transition">
                <span>12 members</span>
                <span>•</span>
                <span>Last active</span>
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2">

            {/* Launch text */}
            <span className="text-lg text-gray-700 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-blue-900 transition-all duration-200">
              Launch
            </span>

            {/* Arrow */}
            <FaArrowRight className="text-gray-700 group-hover:text-blue-900 transform group-hover:translate-x-1 transition" />
          </div>
        </a>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 text-sm">
        <a
          href="#"
          className="block text-blue-800 hover:underline mb-2"
        >
          Create a new workspace
        </a>

        <p className="text-gray-600">
          Not seeing your workspace?{" "}
          <a href="#" className="text-blue-800 hover:underline">
            Try a different email
          </a>
        </p>
      </div>
    </div>
  );
};