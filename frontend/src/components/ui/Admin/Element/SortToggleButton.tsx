'use client'

import { useState } from "react"
import { ChevronUp, ChevronDown } from "lucide-react"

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
      className={`flex items-center gap-1 px-3 py-2 rounded 
      transition-colors
      ${isActive ? "text-[#1264A3]" : "text-gray-700"}
      hover:bg-gray-100`}
    >
      <span className="font-medium">{label}</span>

      {state === "idle" && <ChevronUp size={16} />}
      {state === "asc" && <ChevronUp size={16} />}
      {state === "desc" && <ChevronDown size={16} />}
    </button>
  )
}