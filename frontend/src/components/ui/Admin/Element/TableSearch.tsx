"use client";

import { FiSearch, FiSliders } from "react-icons/fi";
import { cn } from "@/lib/utils";

type Props = {
  memberCount?: number;
  label?: string;
  linkLabel?: string;
  filterIcon?: string;
  onExport?: () => void;

  filterLabel?: string;
  onFilterClick?: () => void;

  searchPlaceholder?: string;
  onSearchChange?: (value: string) => void;
};

export function TableSearch({
  memberCount,
  label,
  linkLabel,
  filterIcon,
  onExport,
  filterLabel,
  onFilterClick,
  searchPlaceholder = "Filter by name, email, or ID...",
  onSearchChange,
}: Props) {
  return (
    <div className="w-full flex items-center justify-between px-6 py-1 bg-[#f8f8f8]">

      {/* Left */}
      <div className="flex items-center gap-4 text-sm">
        <span className="text-gray-800 font-medium">
          {memberCount} {label}{memberCount > 1 ? "s" : ""}
        </span>

        <button
          onClick={onExport}
          className="text-blue-900 cursor-pointer hover:underline"
        >
          {linkLabel}
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">

        {/* Filter */}
        <button
          onClick={onFilterClick}
          className="flex items-center gap-1 text-sm text-gray-700 hover:text-gray-900"
        >
          {filterLabel}
          {filterIcon && <FiSliders className="text-gray-500 cursor-pointer" />}
        </button>

        {/* Search */}
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-900" />

          <input
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={searchPlaceholder}
            className={cn(
              "w-[220px] h-7",
              "pl-9 pr-3 py-2",
              "rounded-lg border bg-white border-gray-300",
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
{/* <MemberToolbar
  memberCount={1}
  onExport={() => console.log("export")}
  onFilterClick={() => console.log("filter")}
  onSearchChange={(v) => console.log(v)}
/> */}
