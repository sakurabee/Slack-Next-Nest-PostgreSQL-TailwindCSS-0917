"use client";

// RJC

import Image from "next/image";
import { useState, useRef, useCallback, useEffect } from "react";
import ChannelDirectMessage from "@/components/ui/Channel/ChannelDirectMessage";
import MoreActionPannel from "@/components/ui/Menu/MoreActionPannel";
import MenuItems from "@/components/ui/Menu/MenuItems";
import SidebarCreateMenu from "@/components/ui/Menu/SidebarCreateMenu";
import AdminToolsPanel from "@/components/ui/Admin/AdminToolsPanel";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import { resolveMediaUrl } from "@/lib/utils";
import InvitePeopleModal from "@/components/ui/Modal/InvitePeopleModal";
import ManageMembersModal from "@/components/ui/Admin/ManageMembersModal";
import EditWorkspaceModal from "@/components/ui/Admin/EditWorkspaceModal";
import { useSocket } from "@/providers/socketProvider";
import { api } from "@/services/api";
import { usePanel } from "@/providers/panelProvider";
import type { SidebarPanelKey } from "@/providers/panelProvider";

const menus = [
  ["home", "Home", "/sidebar/home.svg", "/sidebar/click_home.svg"],
  ["dm", "DMs", "/sidebar/dmmessage.svg", "/sidebar/click_dmmessage.svg"],
  ["bell", "Activity", "/sidebar/bell.svg", "/sidebar/click_bell.svg"],
  ["files", "Files", "/sidebar/files.svg", "/sidebar/click_files.svg"],
  ["threedots", "More", "/sidebar/threedots.svg", "/sidebar/threedots.svg"],
] as const;

type MenuKey = (typeof menus)[number][0];

type Props = {
  onOpenProfile: () => void;
};

export default function Sidebar({ onOpenProfile }: Props) {
  const { user } = useAuth();
  const { currentWorkspaceId } = useChannel();
  const { workspaceUpdate } = useSocket();
  const { sidebarPanel, openSidebarPanel, closeSidebarPanel } = usePanel();
  const [activeMenu, setActiveMenu] = useState<MenuKey>("home");
  const [hoveredMenu, setHoveredMenu] = useState<MenuKey | null>(null);
  const [showMenuItems, setShowMenuItems] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [workspaceInitial, setWorkspaceInitial] = useState("W");
  const [workspaceId, setWorkspaceId] = useState<number | undefined>(undefined);
  const [workspaceName, setWorkspaceName] = useState<string | undefined>(undefined);
  const [workspaceAvatar, setWorkspaceAvatar] = useState<string | null>(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showManageMembers, setShowManageMembers] = useState(false);
  const [showEditWorkspace, setShowEditWorkspace] = useState(false);
  const [isWorkspaceAdmin, setIsWorkspaceAdmin] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const adminHideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Track which key was just clicked so hover is suppressed until mouse leaves+re-enters
  const justClickedKey = useRef<MenuKey | null>(null);

  const userId = user?.id != null ? Number(user.id) : null;

  useEffect(() => {
    const wsId =
      currentWorkspaceId ??
      (typeof window !== "undefined"
        ? localStorage.getItem("currentWorkspaceId")
        : null);
    if (!wsId) return;
    api
      .get(`/workspaces/${wsId}`)
      .then((res: any) => {
        if (res?.ok && res?.workspace?.name) {
          setWorkspaceInitial(res.workspace.name.charAt(0).toUpperCase());
          setWorkspaceId(res.workspace.id);
          setWorkspaceName(res.workspace.name);
          setWorkspaceAvatar(res.workspace.avatar ?? null);
          const creatorId =
            res.workspace.creator?.id ?? res.workspace.creator_id;
          setIsWorkspaceAdmin(userId != null && Number(creatorId) === userId);
        }
      })
      .catch(() => { });
  }, [userId, currentWorkspaceId]);

  // React to real-time workspace updates from socket
  useEffect(() => {
    if (!workspaceUpdate || workspaceUpdate.workspace_id !== workspaceId) return;
    setWorkspaceName(workspaceUpdate.name);
    setWorkspaceInitial(workspaceUpdate.name.charAt(0).toUpperCase());
    setWorkspaceAvatar(workspaceUpdate.avatar);
  }, [workspaceUpdate, workspaceId]);

  const handleMouseEnter = (key: MenuKey) => {
    // If this key was just clicked, clear the suppression and skip showing hover
    if (justClickedKey.current === key) return;
    if (hideTimer.current) clearTimeout(hideTimer.current);
    setHoveredMenu(key);
  };

  const handleMouseLeave = (key?: MenuKey) => {
    // Mouse left — clear the click suppression so next enter works normally
    if (key && justClickedKey.current === key) {
      justClickedKey.current = null;
    }
    hideTimer.current = setTimeout(() => setHoveredMenu(null), 100);
  };

  const renderPanel = (key: MenuKey) => {
    if (key === "dm") return <ChannelDirectMessage variant="dm" />;
    if (key === "bell") return <ChannelDirectMessage variant="activity" />;
    if (key === "files") return <ChannelDirectMessage variant="files" />;
    if (key === "threedots") return <MoreActionPannel />;
    return null;
  };

  const handleAvatarClick = useCallback(() => {
    setShowMenuItems((v) => !v);
  }, []);

  const handleProfileClick = useCallback(() => {
    setShowMenuItems(false);
    onOpenProfile();
  }, [onOpenProfile]);

  const handleAdminEnter = () => {
    if (adminHideTimer.current) clearTimeout(adminHideTimer.current);
    setShowAdmin(true);
  };

  const handleAdminLeave = () => {
    adminHideTimer.current = setTimeout(() => setShowAdmin(false), 150);
  };

  return (
    <aside className="h-[calc(100vh-40px)] w-18 bg-[#3f0e40] flex flex-col items-center py-4 justify-between relative">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-lg bg-[#877688] flex items-center justify-center font-semibold cursor-pointer overflow-hidden">
          {workspaceAvatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={resolveMediaUrl(workspaceAvatar) ?? ""} alt="workspace"
              className="w-full h-full object-cover"
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
          ) : workspaceInitial}
        </div>

        <nav className="flex flex-col items-center gap-2 mt-4">
          {menus.map(([key, label, icon, activeIcon]) => {
            const isSidebarPanelActive = (key === "dm" && sidebarPanel === "dm") ||
              (key === "bell" && sidebarPanel === "activity") ||
              (key === "files" && sidebarPanel === "files");
            const isActive = activeMenu === key || isSidebarPanelActive;
            const panel = renderPanel(key);

            return (
              <div
                key={key}
                className="relative flex flex-col items-center text-white cursor-pointer group"
                onMouseEnter={() => panel && handleMouseEnter(key)}
                onMouseLeave={() => handleMouseLeave(key)}
                onClick={() => {
                  setActiveMenu(key);
                  justClickedKey.current = key;
                  setHoveredMenu(null);
                  if (key === "dm" || key === "bell" || key === "files") {
                    const panelKey = key === "bell" ? "activity" : key as SidebarPanelKey;
                    if (sidebarPanel === panelKey) {
                      closeSidebarPanel();
                    } else {
                      openSidebarPanel(panelKey);
                    }
                  } else {
                    closeSidebarPanel();
                  }
                }}
              >
                <div
                  className={`w-10 h-10 p-2 flex items-center justify-center rounded-lg ${isActive ? "bg-[#5e345f]" : "group-hover:bg-[#5e345f]"
                    }`}
                >
                  <Image
                    src={isActive ? activeIcon : icon}
                    alt={label}
                    width={20}
                    height={20}
                    className="group-hover:size-6.75"
                  />
                </div>
                <span className="text-xs mt-1 font-bold">{label}</span>

                {hoveredMenu === key && panel && (
                  <div
                    className="absolute left-full top-0 ml-2 z-50"
                    onMouseEnter={() => handleMouseEnter(key)}
                    onMouseLeave={() => handleMouseLeave(key)}
                  >
                    {panel}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Admin button — only visible to the creator of this specific workspace */}
        {isWorkspaceAdmin && (
          <div
            className="relative flex flex-col items-center text-white cursor-pointer group"
            onMouseEnter={handleAdminEnter}
            onMouseLeave={handleAdminLeave}
          >
            <div className="border-t border-0.5 w-6.5 py-1 mt-7 border-[#532b54]"></div>
            <div className="w-10 h-10 p-2 flex items-center justify-center rounded-lg group-hover:bg-[#5e345f]">
              <Image src="/sidebar/admin.svg" alt="" width={20} height={20} className="group-hover:size-6.75 brightness-0 invert" />
            </div>
            <span className="text-xs mt-1 font-bold">Admin</span>

            {showAdmin && (
              <div
                className="absolute mt-[-10px] left-full ml-3 z-50"
                onMouseEnter={handleAdminEnter}
                onMouseLeave={handleAdminLeave}
              >
                <AdminToolsPanel
                  onManageMembers={() => {
                    setShowAdmin(false);
                    setShowManageMembers(true);
                  }}
                  onEditWorkspace={() => {
                    setShowAdmin(false);
                    setShowEditWorkspace(true);
                  }}
                />
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-4">
        <button
          onClick={() => {
            setShowCreate((v) => !v);
            setShowMenuItems(false);
          }}
          className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors ${showCreate ? "bg-white" : "bg-[#562d58] opacity-[.85] hover:opacity-100"}`}
        >
          {showCreate ? (
            <span className="text-[#3f0e40] text-xl font-light leading-none">
              ✕
            </span>
          ) : (
            <Image src="/sidebar/plus.svg" alt="plus" width={16} height={16} />
          )}
        </button>

        {/* Avatar */}
        <div className="w-10 h-10 relative flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              resolveMediaUrl(user?.avatar ?? undefined) ??
              "/sidebar/init-avatar.png"
            }
            alt="User avatar"
            width={35}
            height={35}
            className="w-[35px] h-[35px] rounded-lg cursor-pointer object-cover"
            onClick={handleAvatarClick}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "/sidebar/init-avatar.png";
            }}
          />
          <span className="absolute -bottom-1 -right-1 w-[14px] h-[14px] rounded-full bg-green-500 border-2 border-[#3f0e40] pointer-events-none" />
        </div>
      </div>

      {/* SidebarCreateMenu — anchored to bottom of sidebar, left edge at sidebar right */}
      {showCreate && (
        <div className="absolute bottom-3 left-full  z-50">
          <SidebarCreateMenu
            onClose={() => setShowCreate(false)}
            onInvitePeople={() => {
              setShowCreate(false);
              setShowInviteModal(true);
            }}
          />
        </div>
      )}

      {/* InvitePeopleModal */}
      <InvitePeopleModal
        modal={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        workspaceId={workspaceId}
        workspaceName={workspaceName}
      />

      {/* ManageMembersModal */}
      <ManageMembersModal
        open={showManageMembers}
        onClose={() => setShowManageMembers(false)}
        workspaceId={workspaceId}
        workspaceName={workspaceName}
        currentUserId={userId}
      />

      {/* EditWorkspaceModal */}
      <EditWorkspaceModal
        open={showEditWorkspace}
        onClose={() => setShowEditWorkspace(false)}
        workspaceId={workspaceId}
        workspaceName={workspaceName}
        workspaceAvatar={workspaceAvatar}
        onUpdated={(name, avatar) => {
          setWorkspaceName(name);
          setWorkspaceInitial(name.charAt(0).toUpperCase());
          setWorkspaceAvatar(avatar);
        }}
        onDeleted={() => {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("user");
          localStorage.removeItem("currentWorkspaceId");
          window.location.href = "/auth/login?reason=workspace_deleted";
        }}
      />

      {/* MenuItems — anchored above avatar, left-aligned to right edge of sidebar */}
      {showMenuItems && (
        <div className="absolute bottom-5 left-full z-50">
          <MenuItems
            onClose={() => setShowMenuItems(false)}
            onProfile={handleProfileClick}
          />
        </div>
      )}
    </aside>
  );
}
