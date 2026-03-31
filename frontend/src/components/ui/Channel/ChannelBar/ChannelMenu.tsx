

// @author:Ra IlGwon

import {Layout,List,Link as LinkIcon,Zap,Folder,} from "lucide-react";

export default function MenuPopup() {
  return (
    <div className="absolute mt-0.5 w-[304px] h-[210px] rounded-xl bg-[var(--background)]  shadow-xl p-2 text-sm text-[var(--foreground)]">
      
      <MenuItem icon={<Layout size={16} />} label="Canvas" />
      <MenuItem icon={<List size={16} />} label="List"/>
      <MenuItem icon={<LinkIcon size={16} />} label="Link" />
      <MenuItem icon={<Zap size={16} />} label="Workflow" />
      <MenuItem icon={<Folder size={16} />} label="Folder" />

      <div className="my-2 h-px bg-gray-700" />

      <MenuItem label="Edit tabs" />
    </div>
  );
}

function MenuItem({
  icon,
  label,
  active,
}: {
  icon?: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2 text-[var(--foreground)] px-3 py-1 rounded-md cursor-pointer z-50
      ${active ? "" : "hover:bg-[#08f]"}`}
    >
      {icon && <span className="text-[var(--foreground)]">{icon}</span>}
      <span>{label}</span>
    </div>
  );
}