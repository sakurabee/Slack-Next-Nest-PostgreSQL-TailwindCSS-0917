"use client";

//KIH

import React, { useState, useEffect } from "react";
import { api } from "@/services/api";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { chatPath } from "@/lib/channelSlug";
import { useChannel } from "@/hooks/useChannel";

type Item =
  | "divider"
  | {
    label: string;
    icon?: string;
    onClick?: () => void;
    submenu?: ("divider" | { label: string; icon?: string; onClick?: () => void })[];
  };

type WorkspaceInfo = {
  id: number;
  name: string;
  creator_email?: string | null;
  creator_name?: string | null;
  avatar?: string | null;
  creator_id?: number | null;
};

type OtherWorkspace = {
  id: number;
  name: string;
  avatar?: string | null;
  creator_email?: string | null;
};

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

    // Fetch current workspace info
    api.get(`/workspaces/${wsId}`)
      .then((res: any) => {
        if (res?.ok && res?.workspace) {
          setWorkspaceInfo(res.workspace);
        }
      })
      .catch(() => { });

    // Fetch all workspaces for this user to show switcher list
    const email = localStorage.getItem("userEmail");
    if (!email) return;
    api.get(`/workspaces?email=${encodeURIComponent(email)}`)
      .then((res: any) => {
        if (res?.ok && Array.isArray(res.workspaces)) {
          const others = res.workspaces.filter((w: OtherWorkspace) => String(w.id) !== wsId);
          setOtherWorkspaces(others);
        }
      })
      .catch(() => { });
  }, []);

  const workspaceName = workspaceInfo?.name ?? "Workspace";
  const creatorEmail = workspaceInfo?.creator_email ?? (user?.email ?? "");
  const initial = workspaceName.charAt(0).toUpperCase();

  const switchWorkspace = (ws: OtherWorkspace) => {
    onClose?.();
    // Update context so ChannelProvider re-fetches channels automatically
    setCurrentWorkspaceId(ws.id);
    setCurrentChannel(0 as any); // reset so the new workspace's first channel gets selected
    api.get(`/workspaces/${ws.id}/channels`)
      .then((res: any) => {
        const firstChannel = res?.channels?.[0];
        if (firstChannel?.id) {
          setCurrentChannel(firstChannel.id);
          router.push(chatPath(firstChannel.id, false));
        } else {
          router.push(chatPath(ws.id, false));
        }
      })
      .catch(() => router.push(chatPath(ws.id, false)));
  };

  const menuList: Item[] = [
    { label: `Invite people to ${workspaceName}`, onClick: () => { onClose?.(); } },
    "divider",
    { label: "Preferences", onClick: () => { onClose?.(); } },
    {
      label: "Tools & settings",
      submenu: [
        { label: "Tools", onClick: () => { onClose?.(); } },
        { label: "Customize workspace", onClick: () => { onClose?.(); } },
        { label: "Workflow Builder", onClick: () => { onClose?.(); } },
        { label: "Workspace analytics", icon: "/images/WorkspaceMenu/menu-item(dark).svg", onClick: () => { onClose?.(); } },
        "divider",
        { label: "Administration", onClick: () => { onClose?.(); } },
        { label: "Manage apps", onClick: () => { onClose?.(); } },
      ],
    },
    "divider",
    { label: "Open the desktop app", icon: "/images/WorkspaceMenu/slack_hash_128-357251d.png", onClick: () => { onClose?.(); } },
    { label: "Get the mobile app", icon: "/images/WorkspaceMenu/phone.svg", onClick: () => { onClose?.(); } },
    "divider",
    {
      label: "Sign out",
      onClick: () => {
        onClose?.();
        logout();
        router.push("/auth");
      },
    },
  ];

  return (
    <div
      className="w-[344px] bg-[#faf8f8] text-[#4b4a4a] rounded-lg border border-[#e9e8e8d7] shadow-xl p-3"
      onMouseLeave={() => { setOpen(null); onClose?.(); }}
    >
      {/* Header — workspace name + creator email */}
      <div className="flex items-center gap-3 px-2 py-2">
        <div className="w-[36px] h-[36px] rounded-md bg-[#8f8f8f] flex items-center justify-center text-[#dddbdb] text-sm font-semibold shrink-0">
          <p className="text-[20px]">{initial}</p>
        </div>
        <div className="min-w-0">
          <div className="text-[15px] font-semibold truncate">{workspaceName}</div>
          <div className="text-[13px] text-[#7a7979] truncate">{creatorEmail}</div>
        </div>
      </div>

      <div className="border-t border-[#e6e1e1] my-2" />

      {/* Workspace switcher section */}
      <div className="mb-1">
        <p className="text-[12px] text-[#7a7979] px-2 pb-1 font-medium">Never miss a notification</p>
        <p className="text-[12px] text-[#1264a3] px-2 pb-2 cursor-pointer hover:underline">
          Get the Slack app to see notifications from your other workspaces
        </p>

        {/* Other workspaces — scrollable when total workspaces >= 3 */}
        <div className={otherWorkspaces.length >= 2 ? "max-h-[200px] overflow-y-auto" : ""}>
          {otherWorkspaces.map((ws) => {
            const wsInitial = ws.name.charAt(0).toUpperCase();
            return (
              <div
                key={ws.id}
                className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-[#f0eef0] cursor-pointer"
                onClick={() => switchWorkspace(ws)}
              >
                <div className="w-[32px] h-[32px] rounded-md bg-[#611f69] flex items-center justify-center text-white text-sm font-semibold shrink-0">
                  {wsInitial}
                </div>
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold truncate">{ws.name}</div>
                  <div className="text-[12px] text-[#7a7979] truncate">
                    {ws.creator_email ?? ""}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add a workspace */}
        <div
          className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-[#f0eef0] cursor-pointer"
          onClick={() => { onClose?.(); router.push("/auth/workspace/name"); }}
        >
          <div className="w-[32px] h-[32px] rounded-md border-2 border-dashed border-[#aaa] flex items-center justify-center text-[#555] text-lg font-light shrink-0">
            +
          </div>
          <span className="text-[14px] font-medium">Add a workspace</span>
        </div>
      </div>

      <div className="border-t border-[#e6e1e1] mt-2" />

      {/* Menu */}
      <div className="mt-2">
        {menuList.map((item, i) =>
          item === "divider" ? (
            <div key={i} className="border-t border-[#e6e1e1] my-2" />
          ) : (
            <div
              key={i}
              className="flex pt-1 items-center justify-between hover:bg-[#1381ffaf] hover:text-white cursor-pointer relative"
              onMouseEnter={() => item.submenu && setOpen(item.label)}
              onMouseLeave={() => item.submenu && setOpen(null)}
              onClick={() => item.onClick?.()}
            >
              <p className="pl-3">{item.label}</p>

              {item.submenu ? (
                <img src="/images/WorkspaceMenu/right-arrow.svg" className="w-4" />
              ) : (
                item.icon && (
                  <span className="w-[26px] h-[26px] flex items-center justify-center mr-3">
                    <img src={item.icon} className="w-4 h-4" />
                  </span>
                )
              )}

              {item.submenu && open === item.label && (
                <div
                  className="absolute top-0 -right-75"
                  onMouseEnter={() => setOpen(item.label)}
                  onMouseLeave={() => setOpen(null)}
                >
                  <div className="w-[300px] h-[220px] bg-[#faf8f8] text-[#4b4a4a] rounded-lg border border-[#e9e8e8d7] shadow-xl p-3">
                    {item.submenu.map((sub, j) =>
                      sub === "divider" ? (
                        <div key={j} className="border-t border-[#e6e1e1] my-2" />
                      ) : (
                        <div
                          key={j}
                          className="flex mt-1.5 items-center justify-between hover:bg-[#1381ffaf] hover:text-white cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            sub.onClick?.();
                            onClose?.();
                          }}
                        >
                          <p className="pl-3">{sub.label}</p>
                          {sub.icon && <img src={sub.icon} className="w-4" />}
                        </div>
                      )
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
