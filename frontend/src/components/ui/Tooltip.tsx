"use client";

// @author:Ra IlGwon

import React, { useState, useRef, useEffect } from "react";

type TooltipProps = {
  text: string;
  children: React.ReactNode;
};

export const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => {
      setVisible(true);
    }, 600);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setVisible(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      <div
        className={`
          absolute bottom-full left-1/2 -translate-x-1/2
          px-3 py-1.5 mb-2
          text-xs text-white
          bg-[#1f2226]
          border border-[#3b3f45]
          rounded-md
          shadow-lg
          whitespace-nowrap
          z-50
          pointer-events-none
          transition-all duration-300 cubic-bezier(0.34, 1.2, 0.64, 1)
          ${visible 
            ? "opacity-100 scale-100 -translate-y-[5px]" 
            : "opacity-0 scale-90 -translate-y-[5px]"
          }
        `}
        style={{
          transitionProperty: 'opacity, transform, scale',
        }}
      >
        {text}
        
        {/* Arrow - positioned 5px higher */}
        <div
          className={`
            absolute left-1/2 -translate-x-1/2
            w-2 h-2
            bg-[#1f2226]
            border-r border-b border-[#3b3f45]
            rotate-45
            transition-all duration-300 cubic-bezier(0.34, 1.2, 0.64, 1)
            ${visible ? "opacity-100 -translate-y-[2px]" : "opacity-0 translate-y-0"}
          `}
          style={{
            top: 'calc(100% - 1px)',
          }}
        />
      </div>
    </div>
  );
};