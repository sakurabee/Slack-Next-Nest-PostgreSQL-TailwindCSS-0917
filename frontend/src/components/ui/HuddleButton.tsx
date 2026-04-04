

// @author:Ra IlGwon

import React from 'react'
import { Headphones, ChevronDown } from "lucide-react";
type Props = {
  label: string;
  onClick?: () => void;
};

const HuddleButton = ({ label, onClick }: Props) => {
  return (
    <div>
      <button
        onClick={onClick}
        className="h-7.5 flex items-center text-gray-600 gap-1 p-0.5 px-2 border-gray-200 border rounded-lg"
      >
        {/* Icon */}
        <Headphones size={19} />

        {/* Label */}
        <span className=" font-black text-gray-600 text-sm cursor-pointer">
          {label}
        </span>

        {/* Dropdown */}
        <ChevronDown size={14} className="text-gray-800 cursor-pointer" />
      </button>
    </div>
  )
}

export default HuddleButton
