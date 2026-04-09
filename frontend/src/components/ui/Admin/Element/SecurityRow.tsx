"use client";

import SecurityRowContent from "./SecurityRowContent";
import SecurityActionButton from "./SecurityActionButton";

type Props = {
  label: string;
  status?: string | null;
  desc: string;
  action: string;
};

export default function SecurityRow({
  label,
  status,
  desc,
  action,
}: Props) {
  return (
    <div className="flex items-start justify-between px-5 py-4 gap-4 border-t border-gray-300">
      {/* Left */}
      <div className="w-56 shrink-0">
        <p className="text-sm font-medium text-gray-900">{label}</p>
      </div>

      {/* Center */}
      <SecurityRowContent status={status} desc={desc} />

      {/* Right */}
      <SecurityActionButton label={action} />
    </div>
  );
}