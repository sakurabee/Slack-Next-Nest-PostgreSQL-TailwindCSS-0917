import React from "react";
import { Box } from "lucide-react";

const MoreActionPannel = () => {
  return (
    <div
      className="w-[360px]  bg-white rounded-xl shadow-xl overflow-hidden flex flex-col font-sans border border-gray-200"
      role="menu"
    >
       <div className="w-[360px] h-[38px] px-4 pt-4 pb-4">
  <span className="text-[15px] font-bold opacity-[0.9] text-[#1D1C1D]">More</span>
</div>

<div className="px-4 pt-4 pb-[20px]">
  <button
    className="flex items-start w-full gap-3 py-[-16px] transition-colors rounded-lg hover:bg-gray-50 group text-left"
    role="menuitem"
  >
    <div className="bg-[#F9EDFF] min-w-[40px] h-[40px] rounded-[8px] flex justify-center items-center group-hover:bg-[#4e124e] transition-colors">
      <img
        src="/icons/Tools.svg"
        alt=""
        className="w-[20px] transition-all group-hover:brightness-0 group-hover:invert"
      />
    </div>
    <div className="flex w-[276px] h-[22px] flex-col">
      <span className="text-[15px] font-bold opacity-[0.88] text-[#333133] leading-normal">
        Tools
      </span>
      <span className="w-[276px] h-[18px] text-[13px] opacity-[0.8] text-[#333133] leading-snug">
        Create and find workflows and apps
      </span>
    </div>
  </button>
</div>
      <div className="w-[360px] h-[42px] hover:bg-[#f8f8f8] transition-colors border-t border-gray-100 ">
        <button
          className="w-full px-[15px] pt-[16px] text-[13px]  text-[#356f9b] font-medium text-left  transition-colors"
          type="button"
        >
          Customize navigation bar
        </button>
      </div>
    </div>
  );
};

export default MoreActionPannel;
