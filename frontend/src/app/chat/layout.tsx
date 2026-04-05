'use client'

import Topvar from "@/components/Layout/chat/Topbar";
import ChannelHeader from '@/components/ui/Channel/ChannelHeader';
import Sidebar from "@/components/Layout/chat/Sidebar";
import MessageInput from "@/components/ui/Message/MessageInput"
import ChannelBarNavigation from "@/components/ui/Channel/ChannelBarNavigation"
import CreateChannelModal from "@/components/ui/Modal/CreateChannelModal";
import { useChannel } from "@/hooks/useChannel";
import { useAuth } from "@/hooks/useAuth";
import { useState, useCallback, useRef, useEffect } from "react";
import ChatSidebar from '@/components/Layout/chat/ChatSidebar';
import ChatShell from "@/components/Layout/chat/ChatShell";
import { ChannelProvider } from "@/providers/channelProvider";
import { MessageProvider } from "@/providers/messageProvider";
import { PanelProvider, usePanel } from "@/providers/panelProvider";
import Thread from "@/components/ui/Thread/Thread";
import { ProfilePanel } from "@/components/ui/Profile/ProfilePanel";
import { ProfileEditor } from "@/components/ui/Profile/ProfileEditor";
import { resolveMediaUrl } from "@/lib/utils";
import { usePathname, useRouter } from "next/navigation";
import { useMessage } from "@/hooks/useMessage";
import { UserStatusProvider } from "@/providers/userStatusContext";
import DMsPanel from "@/components/ui/SidebarPanels/DMsPanel";
import ActivityPanel from "@/components/ui/SidebarPanels/ActivityPanel";
import FilesPanel from "@/components/ui/SidebarPanels/FilesPanel";

/** Route guard: redirect unauthenticated users appropriately */
function useRouteGuard() {
  const router = useRouter();
  useEffect(() => {
    const registrationToken = localStorage.getItem("slack.com-!@#$%^&*()");
    if (!registrationToken) {
      router.replace("/auth/register");
      return;
    }
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      router.replace("/auth");
      return;
    }
  }, [router]);
}

const PROFILE_MIN_W = 360;
const KEY_PROFILE = "slackClone.profileWidth";

const DEFAULT_AVATAR = "/images/profilePanel/user.png";

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function CreateChannelModalConnected({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { refreshChannels } = useChannel();
  return (
    <CreateChannelModal
      modal={open}
      onClose={() => onOpenChange(false)}
      onChannelCreated={refreshChannels}
    />
  );
}

function MessageInputConnected() {
  const { channels, currentChannel } = useChannel();
  const { user } = useAuth();
  const selfId = user?.id != null ? Number(user.id) : null;
  const ch = channels.find((c) => c.id === currentChannel);
  let placeholder = "Message #channel";
  if (ch?.isDM) {
    const peer = (ch.members ?? []).find((m) => m.id !== selfId);
    const peerName = peer?.display_name || peer?.name || "them";
    placeholder = `Message ${peerName}`;
  } else if (ch) {
    placeholder = `Message #${ch.displayName}`;
  }
  return <MessageInput placeholder={placeholder} />;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
  const [profileW, setProfileW] = useState(PROFILE_MIN_W);
  const { user } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const isThreadsPage = pathname === "/chat/threads";
  const isFullPage = pathname === "/chat/threads" || pathname === "/chat/huddles" || pathname === "/chat/drafts" || pathname === "/chat/directories";
  const { activePanel, openProfile, closePanel, profileUser, sidebarPanel, closeSidebarPanel } = usePanel();
  const { closeThread } = useMessage();

  const chatAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = Number(localStorage.getItem(KEY_PROFILE));
    if (!Number.isNaN(saved) && saved >= PROFILE_MIN_W) setProfileW(saved);
  }, []);

  // When navigating to threads/huddles page, close all right panels
  useEffect(() => {
    if (isFullPage) {
      closePanel();
      closeThread();
    }
  }, [isFullPage]);

  const handleOpenProfile = useCallback(() => {
    closeThread();
    // Called from sidebar header — always opens own profile
    openProfile({
      isSelf: true,
      name: user?.name ?? "User",
      name1: user?.display_name ?? user?.name ?? "User",
      avatar: resolveMediaUrl(user?.avatar) ?? DEFAULT_AVATAR,
      email: user?.email ?? "",
      status: (user?.status === "online" || user?.status === "offline") ? user.status : "online",
      lastSeen: "local time",
    });
    setShowEditor(false);
    if (isFullPage) router.back();
  }, [closeThread, openProfile, user, pathname, router]);

  const handleCloseProfile = useCallback(() => {
    closePanel();
    setShowEditor(false);
  }, [closePanel]);

  const handleOpenEditor = useCallback(() => {
    setShowEditor(true);
  }, []);

  const handleCloseEditor = useCallback(() => {
    setShowEditor(false);
  }, []);

  const onProfileHandleDrag = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    let lastX = e.clientX;
    const onMove = (ev: MouseEvent) => {
      const dx = ev.clientX - lastX;
      lastX = ev.clientX;
      setProfileW((w) => {
        const chatAreaWidth = chatAreaRef.current?.offsetWidth ?? 800;
        const maxW = Math.floor(chatAreaWidth * 0.5);
        const next = clamp(w - dx, PROFILE_MIN_W, maxW);
        localStorage.setItem(KEY_PROFILE, String(Math.round(next)));
        return next;
      });
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, []);

  const showProfile = activePanel === "profile" && !showEditor;
  const showThread = activePanel === "thread";

  return (
    <div className="bg-[var(--purple)] relative">
      <Topvar />
      <div className="flex pr-1">
        <Sidebar onOpenProfile={handleOpenProfile} />
        <div ref={chatAreaRef} className="w-full min-w-0 flex">
          {sidebarPanel ? (
            /* Full-width sidebar panel overlay */
            <div className="flex flex-1 min-w-0 h-[calc(100vh-40px)]">
              <div className="flex-1 min-w-0 overflow-hidden rounded-l-md">
                {sidebarPanel === 'dm' && <DMsPanel />}
                {sidebarPanel === 'activity' && <ActivityPanel />}
                {sidebarPanel === 'files' && <FilesPanel />}
              </div>
            </div>
          ) : (
            <div className="flex-1 min-w-0">
              <ChatShell
                sidebar={<ChatSidebar setOpen={() => setModal(true)} />}
                main={
                  isFullPage ? (
                    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden">
                      {children}
                    </div>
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

          {/* Profile panel — only when activePanel === 'profile' and no sidebar panel */}
          {showProfile && !sidebarPanel && (
            <>
              <div
                role="separator"
                aria-orientation="vertical"
                aria-label="Resize profile panel"
                className="relative w-0 shrink-0 cursor-col-resize select-none outline-none focus:outline-none"
                onMouseDown={onProfileHandleDrag}
              >
                <div className="absolute inset-y-0 -left-1 -right-1 z-10 hover:bg-[#1264a3]/25 transition-colors" />
              </div>
              <div
                className="shrink-0 h-[calc(100vh-44px)] overflow-hidden rounded-r-lg shadow-[-4px_0_8px_rgba(0,0,0,0.1)]"
                style={{ width: profileW }}
              >
                <ProfilePanel
                  user={profileUser ?? {
                    isSelf: true,
                    name: user?.name ?? "User",
                    name1: user?.display_name ?? user?.name ?? "User",
                    avatar: resolveMediaUrl(user?.avatar) ?? DEFAULT_AVATAR,
                    email: user?.email ?? "",
                    status: (user?.status === "online" || user?.status === "offline") ? user.status : "online",
                    lastSeen: "local time",
                  }}
                  onClose={handleCloseProfile}
                  onEditProfile={profileUser?.isSelf !== false ? handleOpenEditor : undefined}
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* ProfileEditor — modal overlay, independent of panel state */}
      {showEditor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) handleCloseEditor();
          }}
        >
          <ProfileEditor
            user={{
              name: user?.name ?? "User",
              displayName: user?.display_name ?? user?.name ?? "",
              timeZone: "(UTC+09:00) Osaka, Sapporo, Tokyo",
              avatarUrl: resolveMediaUrl(user?.avatar) ?? DEFAULT_AVATAR,
            }}
            onClose={handleCloseEditor}
          />
        </div>
      )}

      <CreateChannelModalConnected open={modal} onOpenChange={setModal} />
    </div>
  );
}
