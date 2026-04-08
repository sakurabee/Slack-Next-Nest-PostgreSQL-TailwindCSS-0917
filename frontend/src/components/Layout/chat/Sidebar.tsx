"use client";

import Image from "next/image";
import { useState, useCallback } from "react";
import SidebarCreateMenu from "@/components/ui/Menu/SidebarCreateMenu";
import { useAuth } from "@/hooks/useAuth";
import { resolveMediaUrl } from "@/lib/utils";
import InvitePeopleModal from "@/components/ui/Modal/InvitePeopleModal";
import ManageMembersModal from "@/components/ui/Admin/ManageMembersModal";
import EditWorkspaceModal from "@/components/ui/Admin/EditWorkspaceModal";
import MenuItems from "@/components/ui/Menu/MenuItems";
import { useWorkspaceState } from "@/components/Layout/chat/sidebar/useWorkspaceState";
import { SidebarNav } from "@/components/Layout/chat/sidebar/SidebarNav";

type Props = { onOpenProfile: () => void };

export default function Sidebar({ onOpenProfile }: Props) {
  const { user } = useAuth();
  const { workspaceInitial, workspaceId, workspaceName, workspaceAvatar, setWorkspaceName, setWorkspaceInitial, setWorkspaceAvatar, isWorkspaceAdmin, userId } = useWorkspaceState();
  const [activeMenu, setActiveMenu] = useState<any>("home");
  const [showMenuItems, setShowMenuItems] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showManageMembers, setShowManageMembers] = useState(false);
  const [showEditWorkspace, setShowEditWorkspace] = useState(false);

  const handleAvatarClick = useCallback(() => setShowMenuItems((v) => !v), []);
  const handleProfileClick = useCallback(() => { setShowMenuItems(false); onOpenProfile(); }, [onOpenProfile]);

  return (
    <aside className="h-[calc(100vh-40px)] w-18 bg-[#3f0e40] flex flex-col items-center py-2 justify-between relative">
      <div className="flex flex-col items-center">
        <div className="w-8.5 h-8.5 rounded-lg bg-[#877688] flex items-center justify-center font-semibold text-xl cursor-pointer overflow-hidden">
          {workspaceAvatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={resolveMediaUrl(workspaceAvatar) ?? ""} alt="workspace" className="w-full h-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
          ) : workspaceInitial}
        </div>
        <SidebarNav activeMenu={activeMenu} setActiveMenu={setActiveMenu} isWorkspaceAdmin={isWorkspaceAdmin} onManageMembers={() => setShowManageMembers(true)} onEditWorkspace={() => setShowEditWorkspace(true)} />
      </div>

      <div className="flex flex-col items-center gap-4">
        <button onClick={() => { setShowCreate((v) => !v); setShowMenuItems(false); }} className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors ${showCreate ? "bg-white" : "bg-[#562d58] opacity-[.85] hover:opacity-100"}`}>
          {showCreate ? <span className="text-[#3f0e40] text-xl font-light leading-none">✕</span> : <Image src="/sidebar/plus.svg" alt="plus" width={16} height={16} />}
        </button>
        <div className="w-10 h-10 relative flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={resolveMediaUrl(user?.avatar ?? undefined) ?? "/sidebar/init-avatar.png"} alt="User avatar" width={35} height={35} className="w-[35px] h-[35px] rounded-lg cursor-pointer object-cover" onClick={handleAvatarClick} onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/sidebar/init-avatar.png"; }} />
          <span className="absolute -bottom-1 -right-1 w-[14px] h-[14px] rounded-full bg-green-500 border-2 border-[#3f0e40] pointer-events-none" />
        </div>
      </div>

      {showCreate && (
        <div className="absolute bottom-3 left-full z-50">
          <SidebarCreateMenu onClose={() => setShowCreate(false)} onInvitePeople={() => { setShowCreate(false); setShowInviteModal(true); }} />
        </div>
      )}

      <InvitePeopleModal modal={showInviteModal} onClose={() => setShowInviteModal(false)} workspaceId={workspaceId} workspaceName={workspaceName} />
      <ManageMembersModal open={showManageMembers} onClose={() => setShowManageMembers(false)} workspaceId={workspaceId} workspaceName={workspaceName} currentUserId={userId} />
      <EditWorkspaceModal open={showEditWorkspace} onClose={() => setShowEditWorkspace(false)} workspaceId={workspaceId} workspaceName={workspaceName} workspaceAvatar={workspaceAvatar}
        onUpdated={(name, avatar) => { setWorkspaceName(name); setWorkspaceInitial(name.charAt(0).toUpperCase()); setWorkspaceAvatar(avatar); }}
        onDeleted={() => { localStorage.removeItem("accessToken"); localStorage.removeItem("user"); localStorage.removeItem("currentWorkspaceId"); window.location.href = "/auth/login?reason=workspace_deleted"; }}
      />
      {showMenuItems && (
        <div className="absolute bottom-5 left-full z-50">
          <MenuItems onClose={() => setShowMenuItems(false)} onProfile={handleProfileClick} />
        </div>
      )}
    </aside>
  );
}
