"use client";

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
      className="
        relative flex items-center
        px-1  text-sm transition
          hover:bg-[var(--dark-background)]
          cursor-pointer
          pl-2.5 pr-2.5 rounded-t-[10px]
          text-[var(--foreground)]
      "
    >
      {children}

      {/* underline */}
      {isActive && (
        <span
          className="absolute left-0 bottom-[-1px] w-full h-[2px] bg-[var(--purple)] rounded-full"
        ></span>
      )}
    </button>
  );
}