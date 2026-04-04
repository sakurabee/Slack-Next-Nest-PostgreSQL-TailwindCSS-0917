"use client";

import { messages } from "@/temp/messages";
// @author:Ra IlGwon

import { useTabs } from "./Taps";
import { ReactNode } from "react";

type Props = {
  value: string;
  children: ReactNode;
};
export function TabsTrigger({ value, children }: Props) {
  const { value: active, setValue } = useTabs();


  const isActive = active === value;
  return (
    <button
      onClick={() => setValue(value)}
      className="relative flex items-center px-1 pl-2.5 pr-2.5 py-1 text-sm transition hover:bg-[var(--dark-background)] opacity-85 hover:opacity-100 cursor-pointer rounded-t-[10px] text-[rgb(29, 28, 29)]]"
    >
      {children}

      {/* underline */}
      {isActive && (
        <span
          className="absolute left-0 bottom-[-5px] w-full h-[2px] bg-[#83388A] rounded-full"
        ></span>
      )}
    </button>
  );
}