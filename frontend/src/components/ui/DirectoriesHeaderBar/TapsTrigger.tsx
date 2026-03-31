"use client";

// RJC

import { useTabs } from "./Taps";

type Props = {
  value: string;
  children: React.ReactNode;
};

export function TabsTrigger({ value, children }: Props) {
  const { value: active, setValue } = useTabs();
  const isActive = active === value;

  const icon = isActive ? `click_${value}.svg` : `${value}.svg`;

  return (
    <button
      onClick={() => setValue(value)}
      className={`relative flex items-center gap-2.5 text-[13px] p-1 font-bold cursor-pointer ${isActive ? "text-gray-700" : "text-gray-500"}`}
    >
      <img
        src={`./images/DirectoriesHeader/${icon}`}
        alt={value}
        width={15}
      />

      {children}

      {isActive && (
        <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#83388a]" />
      )}
    </button>
  );
}