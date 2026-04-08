"use client";

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

type TooltipProps = {
  text: string;
  children: React.ReactNode;
};

export const TooltipBottom: React.FC<TooltipProps> = ({ text, children }) => {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const updatePosition = () => {
    if (triggerRef.current && visible) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + 8,  // 8px gap below the trigger
        left: rect.left + rect.width / 2,
      });
    }
  };

  useEffect(() => {
    if (visible) {
      updatePosition();
      window.addEventListener("scroll", updatePosition, true);
      window.addEventListener("resize", updatePosition);
    }
    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [visible]);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setVisible(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setVisible(false), 10);
  };
  

  return (
    <>
      <div
        ref={triggerRef}
        className="relative inline-flex"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </div>

      {visible && typeof window !== "undefined" &&
        createPortal(
          <div
            className="fixed z-[9999] px-3 py-1.5 text-xs text-white bg-[#1f2226] rounded-md shadow-lg whitespace-nowrap"
            style={{
              top: position.top,
              left: position.left,
              transform: "translateX(-50%)",
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {text}
            {/* Arrow */}
            <div
              className="absolute bottom-full left-1/2 -translate-x-1/2 w-2 h-2 -top-1 bg-[#1f2226] rotate-45"
              style={{ marginBottom: "-4px" }}
            />
          </div>,
          document.body
        )}
    </>
  );
};
