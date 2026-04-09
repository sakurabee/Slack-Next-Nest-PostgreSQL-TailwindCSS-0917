"use client";

import { useState } from "react";
import { FaCheck } from "react-icons/fa";

type BooleanToggleProps = {
  checked?: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
};

export default function BooleanToggle({
  checked = false,
  disabled = false,
  onChange,
}: BooleanToggleProps) {
  const [enabled, setEnabled] = useState(checked);

  const handleToggle = () => {
    if (disabled) return;

    const next = !enabled;
    setEnabled(next);
    onChange?.(next);
  };

  const background = disabled ? "bg-[#EAEAEA]" : enabled ? "bg-[#007A5A]" : "";
  const borders = disabled ? "" : enabled ? "" : "border border-gray-300 hover:border-gray-500";
          enabled ? "" : "bg-[#454447]"
  const knobPosition = disabled? "translate-x-1.5":enabled ? "translate-x-1.5 bg-white" : "translate-x-0 ";
  const facheck = disabled ? "text-gray-500" : "text-white"
  const hoverborder = disabled ? "" : "focus:outline-4 focus:border-[#1264a3] focus:outline-[#b7d0e3]";
  return (
    <button
      onClick={handleToggle}
      className={`w-13.5 h-7.5 rounded-full cursor-pointer flex items-center ${borders} p-1.5 transition ${background} ${hoverborder}  `}
    >
      {/* Check Icon */}
      {enabled && (
        <span className={`text-white text-xs pl-0.5 ${disabled ? "text-gray-950" : ""}`}>
          <FaCheck className={`font-bold text-[14px] ${facheck}`}/>
        </span>
      )}

      {/* Knob */}
      <div
        className={`w-5 h-5 rounded-full bg-gray-600 transition-transform ${knobPosition} `}
      />
    </button>
  );
}
                        