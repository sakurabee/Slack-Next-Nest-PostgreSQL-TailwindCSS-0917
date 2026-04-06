"use client";

import React, { useState, useEffect } from "react";
import { api } from "@/services/api";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { chatPath } from "@/lib/channelSlug";
import { useChannel } from "@/hooks/useChannel";
import { WorkspaceMenuHeader } from "./workspace-menu/WorkspaceMenuHeader";
import { WorkspaceSwitcher } from "./workspace-menu/WorkspaceSwitcher";

type OtherWorkspace = { id: number; name: string; avatar?: string | null; creator_email?: string | null };
type WorkspaceInfo = { id: number; name: string; creator_email?: string | null; creator_id?: number | null };

type MenuItem = "divider" | { label: string; icon?: string; onClick?: () => void; submenu?: ("divider" | { label: string; icon?: string; onClick?: () => void })[] };

export const WorkspaceMenu: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const [open, setOpen] = useState<string | null>(null);
  const [workspaceInfo, setWorkspaceInfo] = useState<WorkspaceInfo | null>(null);
  const [otherWorkspaces, setOtherWorkspaces] = useState<OtherWorkspace[]>([]);
  const router = useRouter();
  const { user, logout } = useAuth();
  const { setCurrentWorkspaceId, setCurrentChannel } = useChannel();

  useEffect(() => {
    const wsId = localStorage.getItem("currentWorkspaceId");
    if (!wsId) return;
    api.get(`/workspaces/${wsId}`).then((res: any) => { if (res?.ok && res?.workspace) setWorkspaceInfo(res.workspace); }).catch(() => { });
    const email = localStorage.getItem("userEmail");
    if (!email) return;
    api.get(`/workspaces?email=${encodeURIComponent(email)}`).then((res: any) => {
      if (res?.ok && Array.isArray(res.workspaces)) setOtherWorkspaces(res.workspaces.filter((w: OtherWorkspace) => String(w.id) !== wsId));
    }).catch(() => { });
  }, []);

  const switchWorkspace = (ws: OtherWorkspace) => {
    onClose?.();
    setCurrentWorkspaceId(ws.id);
    setCurrentChannel(0 as any);
    api.get(`/workspaces/${ws.id}/channels`).then((res: any) => {
      const firstChannel = res?.channels?.[0];
      if (firstChannel?.id) { setCurrentChannel(firstChannel.id); router.push(chatPath(firstChannel.id, false)); }
      else router.push(chatPath(ws.id, false));
    }).catch(() => router.push(chatPath(ws.id, false)));
  };

  const menuList: MenuItem[] = [
    { label: `Invite people to ${workspaceInfo?.name ?? "Workspace"}`, onClick: () => onClose?.() },
    "divider",
    { label: "Preferences", onClick: () => onClose?.() },
    { label: "Tools & settings", submenu: [{ label: "Tools", onClick: () => onClose?.() }, { label: "Customize workspace", onClick: () => onClose?.() }, "divider", { label: "Administration", onClick: () => onClose?.() }] },
    "divider",
    { label: "Sign out", onClick: () => { onClose?.(); logout(); router.push("/auth"); } },
  ];

  return (
    <div className="w-[344px] bg-[#faf8f8] text-[#4b4a4a] rounded-lg border border-[#e9e8e8d7] shadow-xl p-3" onMouseLeave={() => { setOpen(null); onClose?.(); }}>
      <WorkspaceMenuHeader workspaceName={workspaceInfo?.name ?? "Workspace"} creatorEmail={workspaceInfo?.creator_email ?? (user?.email ?? "")} />
      <div className="border-t border-[#e6e1e1] my-2" />
      <WorkspaceSwitcher otherWorkspaces={otherWorkspaces} onSwitch={switchWorkspace} onClose={onClose} />
      <div className="border-t border-[#e6e1e1] mt-2" />
      <div className="mt-2">
        {menuList.map((item, i) =>
          item === "divider" ? (
            <div key={i} className="border-t border-[#e6e1e1] my-2" />
          ) : (
            <div key={i} className="flex pt-1 items-center justify-between hover:bg-[#1381ffaf] hover:text-white cursor-pointer relative"
              onMouseEnter={() => (item as any).submenu && setOpen((item as any).label)}
              onMouseLeave={() => (item as any).submenu && setOpen(null)}
              onClick={() => (item as any).onClick?.()}
            >
              <p className="pl-3">{(item as any).label}</p>
              {(item as any).submenu && open === (item as any).label && (
                <div className="absolute top-0 -right-75" onMouseEnter={() => setOpen((item as any).label)} onMouseLeave={() => setOpen(null)}>
                  <div className="w-[300px] bg-[#faf8f8] text-[#4b4a4a] rounded-lg border border-[#e9e8e8d7] shadow-xl p-3">
                    {(item as any).submenu.map((sub: any, j: number) =>
                      sub === "divider" ? <div key={j} className="border-t border-[#e6e1e1] my-2" /> :
                        <div key={j} className="flex mt-1.5 items-center justify-between hover:bg-[#1381ffaf] hover:text-white cursor-pointer" onClick={(e) => { e.stopPropagation(); sub.onClick?.(); onClose?.(); }}>
                          <p className="pl-3">{sub.label}</p>
                        </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
};
