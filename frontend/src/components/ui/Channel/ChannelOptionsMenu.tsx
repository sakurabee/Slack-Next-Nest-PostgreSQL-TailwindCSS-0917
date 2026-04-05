"use client";

import { useState } from "react";
import Image from "next/image";

export default function ChannelOptionsMenu() {
  const filterOptions = [
    { label: "Active only", sublabel: "New activity within the last 30 days" },
    { label: "Unreads" },
    { label: "Mentions" },
    { label: "All" },
  ];

  const sortOptions = [
    { label: "A-Z" },
    { label: "Recency" },
    { label: "Priority" },
  ];

  const suggestedSections = [
    { label: "Daily reads", icon: "/sidebarIcons/Daily_reads.png" },
    { label: "My team", icon: "/sidebarIcons/My_team.png" },
    { label: "Announcements", icon: "/sidebarIcons/Announcements.png" },
    { label: "Social", icon: "/sidebarIcons/Social.png" },
  ];

  const [isFilterHover, setIsFilterHover] = useState(false);
  const [isSubmenuHover, setIsSubmenuHover] = useState(false);

  const isOpen = isFilterHover || isSubmenuHover;

  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedSort, setSelectedSort] = useState("A-Z");

  return (
    <div className="relative inline-block">
      {/* ================= MAIN MENU ================= */}
      <div className="w-[303px] rounded-[8px] border border-[#cfcfcf] bg-white shadow-md overflow-hidden">
        {/* Header */}
        <div className="py-[10px] border-b border-[#e0e0e0]">
          <div
            className="flex cursor-pointer items-center justify-between px-[20px] py-[6px] hover:bg-[#1264a3] group"
            onMouseEnter={() => setIsFilterHover(true)}
            onMouseLeave={() => setIsFilterHover(false)}
          >
            <span className="text-[15px] font-semibold text-[#222] group-hover:text-white">
              Filter and sort
            </span>

            <div className="flex items-center gap-[4px] text-[#555] group-hover:text-white">
              <span className="text-[14px]">{selectedFilter}</span>
              <span className="text-[16px]">›</span>
            </div>
          </div>
        </div>

        {/* Suggested Sections */}
        <div className="border-b border-[#e0e0e0] pt-[14px] pb-[10px]">
          <div className="mb-[10px] px-[20px] text-[13px] text-[#888]">
            Suggested channel sections
          </div>

          {suggestedSections.map((section) => (
            <div
              key={section.label}
              className="group flex cursor-pointer items-center gap-[12px] px-[20px] py-[5px] hover:bg-[#1264a3]"
            >
              <div className="flex h-[22px] w-[22px] items-center justify-center rounded-[5px] bg-[#f0f0f0] group-hover:bg-white/20">
                <Image
                  src={section.icon}
                  alt={section.label}
                  width={18}
                  height={18}
                />
              </div>

              <span className="text-[15px] text-[#222] group-hover:text-white">
                {section.label}
              </span>
            </div>
          ))}

          <div className="cursor-pointer px-[20px] py-[6px] text-[15px] text-[#222] hover:bg-[#1264a3] hover:text-white">
            Create your own...
          </div>
        </div>

        {/* Quick tips */}
        <div className="border-b border-[#e0e0e0] pt-[14px] pb-[10px]">
          <div className="mb-[10px] px-[20px] text-[13px] text-[#888]">
            Quick tips
          </div>

          <div className="flex items-start gap-[12px] px-[20px] py-[7px]">
            <div className="mt-[10px] flex h-[22px] w-[22px] items-center justify-center">
              <Image
                src="/cleanup.svg"
                alt="cleanup"
                width={20}
                height={20}
                className="opacity-80"
              />
            </div>

            <div>
              <div className="text-[14px] text-[#626164]">
                Clean up your channel list
              </div>
              <div className="text-[13px] text-[#626164]">
                Looking fresh! No new recommendati...
              </div>
            </div>
          </div>

          <div className="group flex cursor-pointer items-center gap-[12px] px-[20px] py-[7px] hover:bg-[#1264a3]">
            <div className="flex h-[22px] w-[22px] items-center justify-center">
              <Image
                src="/sidebarIcons/add_desk.svg"
                alt="bulk manage"
                width={18}
                height={18}
                className="group-hover:brightness-0 group-hover:invert"
              />
            </div>

            <span className="text-[15px] text-[#222] group-hover:text-white">
              Bulk manage conversations
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="py-[10px]">
          <div className="cursor-pointer px-[20px] py-[4px] text-[15px] text-[#222] hover:bg-[#1264a3] hover:text-white">
            Edit defaults
          </div>
        </div>
      </div>

      {/* ================= SUBMENU PANEL ================= */}
      {isOpen && (
        <div
          className="absolute left-[100%] top-0 w-[280px] h-[305px] rounded-[8px] border border-[#cfcfcf] bg-white shadow-lg z-50"
          onMouseEnter={() => setIsSubmenuHover(true)}
          onMouseLeave={() => setIsSubmenuHover(false)}
        >
          {/* Filter Section */}
          <div className="px-6 pt-4 text-[14px] text-[#222] opacity-70">
            Filter conversations by:
          </div>

          {filterOptions.map((item) => {
            const isActive = selectedFilter === item.label;

            return (
              <button
                key={item.label}
                onClick={() => setSelectedFilter(item.label)}
                className={`w-full flex items-start gap-2 py-0.5 text-left text-[15px] text-[#222]
                  ${isActive ? "text-[#1264a3] font-medium" : "text-[#222]"}
                  hover:bg-[#1264a3] hover:text-white`}
              >
                <span className="w-4 flex justify-center">
                  {isActive && "✓"}
                </span>

                <div>
                  <div>{item.label}</div>
                  {item.sublabel && (
                    <div className="text-xs opacity-85">
                      {item.sublabel}
                    </div>
                  )}
                </div>
              </button>
            );
          })}

          <div className="border-t my-2 border-[#cfcfcf]" />

          {/* Sort Section */}
          <div className="px-4 py-2 text-sm text-gray-500">
            Sort conversations by:
          </div>

          {sortOptions.map((item) => {
            const isActive = selectedSort === item.label;

            return (
              <button
                key={item.label}
                onClick={() => setSelectedSort(item.label)}
                className={`w-full flex items-center gap-2 py-0.5 text-left text-[15px] text-[#222]
                  ${isActive ? "text-[#1264a3] font-medium" : "text-[#222]"}
                  hover:bg-[#1264a3] hover:text-white`}
              >
                <span className="w-4 flex justify-center">
                  {isActive && "✓"}
                </span>

                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}