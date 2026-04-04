"use client";

// @author:Ra IlGwon

import React, { useState } from "react";
type TooltipProps = {
  text: string;
  children: React.ReactNode;
};

export const TooltipBottom: React.FC<TooltipProps> = ({ text, children }) => {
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
            absolute  left-1/2 -translate-x-1/2 top-10
            px-3 py-1.5
            text-xs text-white
            bg-[#1f2226]
            rounded-md
            shadow-lg
            whitespace-nowrap
            z-50
          "
        >
          {text}{/* Arrow */}
          <div
            className="
              absolute bottom-full left-1/2 -translate-x-1/2
              w-2 h-2 -top-1
              bg-[#1f2226]
              rotate-45
            "
          />
        </div>
      )}
    </div>
  );
};
