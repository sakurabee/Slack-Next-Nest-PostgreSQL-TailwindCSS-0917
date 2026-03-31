"use client";

// @author:Ra IlGwon

import React, { useState } from "react";
type TooltipProps = {
  text: string;
  children: React.ReactNode;
};

export const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    > {children}

      {visible && (
        <div
          className="
            absolute bottom-full left-1/2 -translate-x-1/2 mb-2
            px-3 py-1.5
            text-xs text-white
            bg-[#1f2226]
            border border-[#3b3f45]
            rounded-md
            shadow-lg
            whitespace-nowrap
            z-50
          "
        >
          {text}{/* Arrow */}
          <div
            className="
              absolute top-full left-1/2 -translate-x-1/2
              w-2 h-2
              bg-[#1f2226]
              border-r border-b border-[#3b3f45]
              rotate-45
            "
          />
        </div>
      )}
    </div>
  );
};
