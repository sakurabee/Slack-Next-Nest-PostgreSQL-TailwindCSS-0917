

// @author:Ra IlGwon

import React from 'react'
import { Headphones, ChevronDown } from "lucide-react";
type Props = {
  onClick?: () => void;
};

const HuddleButton=({onClick}:Props)=> {
  return (
    <div>
      <button
      onClick={onClick} 
      className="flex items-center gap-1 p-0.5 px-2 border-gray-200 border rounded-lg"
    >
      {/* Icon */}
      <Headphones size={16} />

      {/* Label */}
      <span className="font-medium text-gray-200">
        |
      </span>

      {/* Dropdown */}
      <ChevronDown size={14} className="text-gray-800" />
    </button>
    </div>
  )
}

export default HuddleButton
