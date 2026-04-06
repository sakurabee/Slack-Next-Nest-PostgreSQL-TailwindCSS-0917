'use client'

import Topvar from "@/components/Layout/chat/Topbar";
import ChannelHeader from '@/components/ui/Channel/ChannelHeader';
import Sidebar from "@/components/Layout/chat/Sidebar";
import ChannelBarNavigation from "@/components/ui/Channel/ChannelBarNavigation"
import CreateChannelModal from "@/components/ui/Modal/CreateChannelModal";
import { useChannel } from "@/hooks/useChannel";
import { useState, useCallback, useEffect } from "react";
import ChatSidebar from '@/components/Layout/chat/ChatSidebar';
import ChatShell from "@/components/Layout/chat/ChatShell";
import { ChannelProvider } from "@/providers/channelProvider";
import { MessageProvider } from "@/providers/messageProvider";
import { PanelProvider, usePanel } from "@/providers/panelProvider";
import Thread from "@/components/ui/Thread/Thread";
import { ProfileEditor } from "@/components/ui/Profile/ProfileEditor";
import { resolveMediaUrl } from "@/lib/utils";
import { usePathname, useRouter } from "next/navigation";
import { useMessage } from "@/hooks/useMessage";
import { UserStatusProvider } from "@/providers/userStatusContext";
import { useAuth } from "@/hooks/useAuth";
import { useRouteGuard } from "./layout/useRouteGuard";
import { useProfileResize } from "./layout/useProfileResize";
import { MessageInputConnected } from "./layout/MessageInputConnected";
import { ProfilePanelSection } from "./layout/ProfilePanelSection";
import { SidebarPanelContent } from "./layout/SidebarPanelContent";

const DEFAULT_AVATAR = "/images/profilePanel/user.png";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ChannelProvider>
      <PanelProvider>
        <MessageProvider>
          <UserStatusProvider>
            <LayoutInner>{children}</LayoutInner>
          </UserStatusProvider>
        </MessageProvider>
      </PanelProvider>
    </ChannelProvider>
  );
}

function LayoutInner({ children }: { children: React.ReactNode }) {
  useRouteGuard();
  const [modal, setModal] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const { user } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const isFullPage = ["/chat/threads", "/chat/huddles", "/chat/drafts", "/chat/directories"].includes(pathname);
  const { activePanel, openProfile, closePanel, profileUser, sidebarPanel } = usePanel();
  const { closeThread } = useMessage();
  const { refreshChannels } = useChannel();
  const { profileW, chatAreaRef, onProfileHandleDrag } = useProfileResize();

  useEffect(() => { if (isFullPage) { closePanel(); closeThread(); } }, [isFullPage]);

  const handleOpenProfile = useCallback(() => {
    closeThread();
    openProfile({ isSelf: true, name: user?.name ?? "User", name1: user?.display_name ?? user?.name ?? "User", avatar: resolveMediaUrl(user?.avatar) ?? DEFAULT_AVATAR, email: user?.email ?? "", status: (user?.status === "online" || user?.status === "offline") ? user.status : "online", lastSeen: "local time" });
    setShowEditor(false);
    if (isFullPage) router.back();
  }, [closeThread, openProfile, user, isFullPage, router]);

  const showProfile = activePanel === "profile" && !showEditor;
  const showThread = activePanel === "thread";

  return (
    <div className="bg-[var(--purple)] relative">
      <Topvar />
      <div className="flex pr-1">
        <Sidebar onOpenProfile={handleOpenProfile} />
        <div ref={chatAreaRef} className="w-full min-w-0 flex">
          {sidebarPanel ? (
            <SidebarPanelContent panel={sidebarPanel} />
          ) : (
            <div className="flex-1 min-w-0">
              <ChatShell
                sidebar={<ChatSidebar setOpen={() => setModal(true)} />}
                main={
                  isFullPage ? (
                    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden">{children}</div>
                  ) : (
                    <div className="flex h-full min-h-0 w-full flex-col">
                      <ChannelHeader />
                      <ChannelBarNavigation />
                      {children}
                      <MessageInputConnected />
                    </div>
                  )
                }
                thread={showThread ? <Thread /> : null}
              />
            </div>
          )}
          {showProfile && !sidebarPanel && (
            <ProfilePanelSection profileUser={profileUser} profileW={profileW} onClose={() => { closePanel(); setShowEditor(false); }} onEditProfile={() => setShowEditor(true)} onProfileHandleDrag={onProfileHandleDrag} />
          )}
        </div>
      </div>
      {showEditor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onMouseDown={(e) => { if (e.target === e.currentTarget) setShowEditor(false); }}>
          <ProfileEditor user={{ name: user?.name ?? "User", displayName: user?.display_name ?? user?.name ?? "", timeZone: "(UTC+09:00) Osaka, Sapporo, Tokyo", avatarUrl: resolveMediaUrl(user?.avatar) ?? DEFAULT_AVATAR }} onClose={() => setShowEditor(false)} />
        </div>
      )}
      <CreateChannelModal modal={modal} onClose={() => setModal(false)} onChannelCreated={refreshChannels} />
    </div>
  );
}
