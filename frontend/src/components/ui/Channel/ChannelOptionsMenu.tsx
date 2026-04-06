"use client";

import { useState } from "react";
import Image from "next/image";
import { FilterSortSubmenu } from "./ChannelOptionsMenu/FilterSortSubmenu";

const suggestedSections = [
  { label: "Daily reads", icon: "/sidebarIcons/Daily_reads.png" },
  { label: "My team", icon: "/sidebarIcons/My_team.png" },
  { label: "Announcements", icon: "/sidebarIcons/Announcements.png" },
  { label: "Social", icon: "/sidebarIcons/Social.png" },
];

export default function ChannelOptionsMenu() {
  const [isFilterHover, setIsFilterHover] = useState(false);
  const [isSubmenuHover, setIsSubmenuHover] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedSort, setSelectedSort] = useState("A-Z");

  const isOpen = isFilterHover || isSubmenuHover;

  return (
    <div className="relative inline-block">
      <div className="w-[303px] rounded-[8px] border border-[#cfcfcf] bg-white shadow-md overflow-hidden">
        {/* Header — Filter and sort */}
        <div className="py-[10px] border-b border-[#e0e0e0]">
          <div
            className="flex cursor-pointer items-center justify-between px-[20px] py-[6px] hover:bg-[#1264a3] group"
            onMouseEnter={() => setIsFilterHover(true)}
            onMouseLeave={() => setIsFilterHover(false)}
          >
            <span className="text-[15px] font-semibold text-[#222] group-hover:text-white">Filter and sort</span>
            <div className="flex items-center gap-[4px] text-[#555] group-hover:text-white">
              <span className="text-[14px]">{selectedFilter}</span>
              <span className="text-[16px]">›</span>
            </div>
          </div>
        </div>

        {/* Suggested Sections */}
        <div className="border-b border-[#e0e0e0] pt-[14px] pb-[10px]">
          <div className="mb-[10px] px-[20px] text-[13px] text-[#888]">Suggested channel sections</div>
          {suggestedSections.map((section) => (
            <div key={section.label} className="group flex cursor-pointer items-center gap-[12px] px-[20px] py-[5px] hover:bg-[#1264a3]">
              <div className="flex h-[22px] w-[22px] items-center justify-center rounded-[5px] bg-[#f0f0f0] group-hover:bg-white/20">
                <Image src={section.icon} alt={section.label} width={18} height={18} />
              </div>
              <span className="text-[15px] text-[#222] group-hover:text-white">{section.label}</span>
            </div>
          ))}
          <div className="cursor-pointer px-[20px] py-[6px] text-[15px] text-[#222] hover:bg-[#1264a3] hover:text-white">Create your own...</div>
        </div>

        {/* Quick tips */}
        <div className="border-b border-[#e0e0e0] pt-[14px] pb-[10px]">
          <div className="mb-[10px] px-[20px] text-[13px] text-[#888]">Quick tips</div>
          <div className="flex items-start gap-[12px] px-[20px] py-[7px]">
            <div className="mt-[10px] flex h-[22px] w-[22px] items-center justify-center">
              <Image src="/cleanup.svg" alt="cleanup" width={20} height={20} className="opacity-80" />
            </div>
            <div>
              <div className="text-[14px] text-[#626164]">Clean up your channel list</div>
              <div className="text-[13px] text-[#626164]">Looking fresh! No new recommendati...</div>
            </div>
          </div>
          <div className="group flex cursor-pointer items-center gap-[12px] px-[20px] py-[7px] hover:bg-[#1264a3]">
            <div className="flex h-[22px] w-[22px] items-center justify-center">
              <Image src="/sidebarIcons/add_desk.svg" alt="bulk manage" width={18} height={18} className="group-hover:brightness-0 group-hover:invert" />
            </div>
            <span className="text-[15px] text-[#222] group-hover:text-white">Bulk manage conversations</span>
          </div>
        </div>

        {/* Footer */}
        <div className="py-[10px]">
          <div className="cursor-pointer px-[20px] py-[4px] text-[15px] text-[#222] hover:bg-[#1264a3] hover:text-white">Edit defaults</div>
        </div>
      </div>

      {isOpen && (
        <FilterSortSubmenu
          selectedFilter={selectedFilter}
          selectedSort={selectedSort}
          onFilterChange={setSelectedFilter}
          onSortChange={setSelectedSort}
          onMouseEnter={() => setIsSubmenuHover(true)}
          onMouseLeave={() => setIsSubmenuHover(false)}
        />
      )}
    </div>
  );
}
