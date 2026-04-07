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
      className={`relative flex items-center gap-1.5 px-3 py-1 text-sm rounded-md transition-all duration-200 cursor-pointer
        ${isActive
          ? "text-black"
          : "text-gray-500 hover:text-black hover:bg-gray-100"
        }
      `}
    >
      {/* icon (always rendered → no shift) */}
      {
        isActive ?
          <img
            src={`/images/channel/${value}_fill.png`}
            alt=""
            className="w-4 h-4"
          /> :
          <img
            src={`/images/channel/${value}.svg`}
            alt=""
            className="w-4 h-4"
          />
      }

      {/* label */}
      <span>{children}</span>

      {/* underline */}
      {value == "canvas" ? "" :
        <span
          className={`absolute left-0 bottom-[-2px] h-[2px] w-full rounded-full bg-[#611f69] transition-all duration-200
          ${isActive ? "opacity-100" : "opacity-0"}
        `}
        />}
    </button>
  );
}