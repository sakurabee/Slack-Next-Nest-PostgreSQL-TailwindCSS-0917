'use client'

import { useState } from "react"
import { HiMiniChevronUpDown, HiMiniChevronUp, HiMiniChevronDown } from "react-icons/hi2";

type SortState = "idle" | "asc" | "desc"

type SortToggleButtonProps = {
  label: string
}

export default function SortToggleButton({ label }: SortToggleButtonProps) {
  const [state, setState] = useState<SortState>("idle")

  const handleClick = () => {
    setState((prev) => {
      if (prev === "idle") return "asc"
      if (prev === "asc") return "desc"
      return "asc"
    })
  }

  const isActive = state !== "idle"

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-1 px-3 py-1 rounded 
      transition-colors cursor-pointer
      ${isActive ? "text-[#1264A3]" : "text-gray-700"}
      `}
    >
      <span className="font-medium">{label}</span>

      {state === "idle" && <HiMiniChevronUpDown size={16} />}
      {state === "asc" && <HiMiniChevronUp size={16} />}
      {state === "desc" && <HiMiniChevronDown size={16} />}
    </button>
  )
}