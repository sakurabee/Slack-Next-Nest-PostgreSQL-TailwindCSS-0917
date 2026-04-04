

// @author:Ra IlGwon

import { Layout, List, Link as LinkIcon, Zap, Folder, } from "lucide-react";

type Props = {
  onClose?: () => void;
};

export default function MenuPopup({ onClose }: Props) {
  return (
    <div className="absolute mt-0.5 w-76 top-8 rounded-xl bg-[var(--background)] shadow-xl p-2 text-sm text-[var(--foreground)] z-50 border border-gray-200">
      <MenuItem icon={<Layout size={16} />} label="Canvas" />
      <MenuItem icon={<List size={16} />} label="List" />
      <MenuItem icon={<LinkIcon size={16} />} label="Link" />
      <MenuItem icon={<Zap size={16} />} label="Workflow" />
      <MenuItem icon={<Folder size={16} />} label="Folder" />

      <div className="my-2 h-px bg-gray-200 dark:bg-gray-700" />

      <MenuItem label="Edit tabs" />
    </div>
  );
}

function MenuItem({
  icon,
  label,
}: {
  icon?: React.ReactNode;
  label: string;
}) {
  return (
    <div
      className="flex items-center gap-2 text-[var(--foreground)] px-3 py-1 rounded-md cursor-pointer hover:bg-blue-500 hover:text-white transition-colors"
    >
      {icon && <span className="text-[var(--foreground)]">{icon}</span>}
      <span>{label}</span>
    </div>
  );
}