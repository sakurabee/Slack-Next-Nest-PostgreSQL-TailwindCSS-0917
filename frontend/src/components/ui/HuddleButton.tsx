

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
      className="flex items-center gap-2 px-3 rounded-md hover:bg-[var(--dark-background)] text-[var(--foreground)] text-sm cursor-pointer transition ] hover:text-[var(--foreground)] py-0.5 "
      style={{ border: "1px solid #444343" }}
    >
      {/* Icon */}
      <Headphones size={16} />

      {/* Label */}
      <span className="font-medium">Huddle</span>

      {/* Dropdown */}
      <ChevronDown size={14} className="text-gray-400" />
    </button>
    </div>
  )
}

export default HuddleButton
