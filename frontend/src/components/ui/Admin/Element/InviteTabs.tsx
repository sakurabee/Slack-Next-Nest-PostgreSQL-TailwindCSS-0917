"use client";

import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { cn } from "@/lib/utils";

type Tab = {
  label: string;
  value: string;
};

type Props = {
  tabs: Tab[];
  defaultValue?: string;
  onTabChange?: (value: string) => void;

  searchPlaceholder?: string;
  onSearchChange?: (value: string) => void;
};

export function InviteTabs({
  tabs,
  defaultValue,
  onTabChange,
  searchPlaceholder = "Search...",
  onSearchChange,
}: Props) {
  const [active, setActive] = useState(defaultValue || tabs[0]?.value);
  const [search, setSearch] = useState("");

  const handleTab = (value: string) => {
    setActive(value);
    onTabChange?.(value);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    onSearchChange?.(value);
  };

  return (
    <div className="w-full bg-[#f8f8f8] border-gray-300">

      {/* Tabs */}
      <div className="flex gap-6 px-6 pt-3">
        {tabs.map((tab) => {
          const isActive = active === tab.value;

          return (
            <div>
              <button
                key={tab.value}
                onClick={() => handleTab(tab.value)}
                className={cn(
                  "pb-1 text-[13px] font-sans cursor-pointer transition",
                  isActive
                    ? "text-gray-800 font-sans font-semibold border-b-2 border-blue-800"
                    : "text-gray-600 font-sans font-semibold hover:text-gray-800"
                )}
              >
                {tab.label}
              </button>
            </div>
          );
        })}
      </div>
        <hr className="w-full border-gray-300" />

      {/* Search */}
      <div className="px-6 py-3">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-800" />

          <input
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder={`Search ${active} invitations by email`}
            className={cn(
              "w-full pl-10 pr-3 py-1.5",
              "rounded-md border",
              "border-gray-300 bg-white",
              "text-sm",
              "focus:outline-none focus:ring-3 focus:ring-blue-200 focus:border-blue-500",
              "placeholder:text-gray-400"
            )}
          />
        </div>
      </div>
    </div>
  );
}

// Usage

// import { InviteTabs } from "@/components/InviteTabs";

// <InviteTabs
//   tabs={[
//     { label: "Pending", value: "pending" },
//     { label: "Accepted", value: "accepted" },
//     { label: "Invite Links", value: "links" },
//   ]}
//   defaultValue="pending"
//   searchPlaceholder="Search pending invitations by email"
// />;