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
import Thread from "@/components/ui/Thread/Thread";
import { ProfilePanel } from "@/components/ui/Profile/ProfilePanel";
import { ProfileEditor } from "@/components/ui/Profile/ProfileEditor";

const PROFILE_MIN_W = 360;
const KEY_PROFILE = "slackClone.profileWidth";

const CURRENT_USER_PROFILE = {
  name: "Alex-rcr",
  name1: "3-RCR",
  avatar: "/sidebar/init-avatar.png",
  email: "toms90305@gmail.com",
  status: "online" as const,
  lastSeen: "2:06 AM local time",
};

const CURRENT_USER_EDITOR = {
  name: "Alex-rcr",
  displayName: "3-RCR",
  timeZone: "(UTC+09:00) Osaka, Sapporo, Tokyo",
};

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
  const [modal, setModal] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [profileW, setProfileW] = useState(PROFILE_MIN_W);

  const chatAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = Number(localStorage.getItem(KEY_PROFILE));
    if (!Number.isNaN(saved) && saved >= PROFILE_MIN_W) setProfileW(saved);
  }, []);

  const handleOpenProfile = useCallback(() => {
    setShowProfile(true);
    setShowEditor(false);
  }, []);

  const handleCloseProfile = useCallback(() => {
    setShowProfile(false);
  }, []);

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

  return (
    <ChannelProvider>
      <MessageProvider>
        <div className="bg-[var(--purple)] relative">
          <Topvar />
          <div className="flex pr-1">
            <Sidebar onOpenProfile={handleOpenProfile} />
            <div ref={chatAreaRef} className="w-full min-w-0 flex">
              <div className="flex-1 min-w-0">
                <ChatShell
                  sidebar={<ChatSidebar setOpen={() => setModal(true)} />}
                  main={
                    <div className="flex h-full min-h-0 w-full flex-col">
                      <ChannelHeader />
                      <ChannelBarNavigation />
                      {children}
                      <MessageInputConnected />
                    </div>
                  }
                  thread={<Thread />}
                />
              </div>

              {/* Resizable ProfilePanel */}
              {showProfile && !showEditor && (
                <>
                  {/* Drag handle — invisible hit area, no visible gap */}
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
                      user={CURRENT_USER_PROFILE}
                      onClose={handleCloseProfile}
                      onEditProfile={handleOpenEditor}
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* ProfileEditor — centered modal overlay */}
          {showEditor && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) handleCloseEditor();
              }}
            >
              <ProfileEditor user={CURRENT_USER_EDITOR} onClose={handleCloseEditor} />
            </div>
          )}

          <CreateChannelModalConnected open={modal} onOpenChange={setModal} />
        </div>
      </MessageProvider>
    </ChannelProvider>
  );
}
