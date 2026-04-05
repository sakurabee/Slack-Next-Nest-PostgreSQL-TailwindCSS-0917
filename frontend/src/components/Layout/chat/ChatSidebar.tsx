"use client";

// @author: jjs

import Image from "next/image";
import { Lato } from "next/font/google";
import ChannelList from "./ChannelList";
import "./Chatsidebar.css";
import { useChannel } from "@/hooks/useChannel";
import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { WorkspaceMenu } from "@/components/Layout/chat/WorkspaceMenu";
import ChannelOptionsMenu from "@/components/ui/Channel/ChannelOptionsMenu";
import { api } from "@/services/api";
import { usePanel } from "@/providers/panelProvider";
import { useMessage } from "@/hooks/useMessage";
import { chatPath } from "@/lib/channelSlug";
import { useSocket } from "@/providers/socketProvider";

type Props = {
  setOpen: () => void;
};

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
});

type SidebarItem =
  | { type: "item"; src: string; label: string }
  | { type: "divider" };

const items: SidebarItem[] = [
  { type: "item", src: "/faMsgThread.svg", label: "Thread" },
  { type: "item", src: "/faHeadphones.svg", label: "Huddle" },
  { type: "item", src: "/faSent.svg", label: "Drafts & sent" },
  { type: "item", src: "/faDirectories.svg", label: "Directories" },
  { type: "divider" },
  { type: "item", src: "/faStarred.svg", label: "Starred" },
];

const footerItems = [
  { src: "/faApps.svg", label: "Apps" },
  { src: "/slackbot.svg", label: "Slack bot", extraClass: "pl-4", rounded: true },
];

function useClickOutside(ref: React.RefObject<HTMLElement | null>, onClose: () => void) {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [ref, onClose]);
}

const ChatSidebar = ({ setOpen }: Props) => {
  const router = useRouter();
  const { closePanel } = usePanel();
  const { closeThread, unreadByChannel } = useMessage();
  const {
    channels: allChannels,
    refreshChannels,
    setCurrentChannel,
    peers,
    refreshPeers,
    currentWorkspaceId,
    currentChannel,
  } = useChannel();
  const channels = allChannels.filter((item) => !item.isDM);
  const dms = allChannels.filter((item) => item.isDM);

  // Build a map: peer userId → DM channel id (for highlighting active peer)
  const selfId = peers.length > 0 ? undefined : undefined; // resolved below via auth
  const peerChannelMap = useMemo(() => {
    const map: Record<number, number> = {};
    for (const dm of dms) {
      const peer = (dm.members ?? []).find((m) => {
        // find the member who is NOT in peers list by matching against known peers
        return peers.some((p) => p.id === m.id);
      });
      if (peer) map[peer.id] = dm.id;
    }
    return map;
  }, [dms, peers]);

  // Sort channels: unread first (by unread count desc), then alphabetical
  const sortedChannels = useMemo(() => {
    return [...channels].sort((a, b) => {
      const ua = unreadByChannel[a.id] ?? 0;
      const ub = unreadByChannel[b.id] ?? 0;
      if (ua > 0 && ub === 0) return -1;
      if (ub > 0 && ua === 0) return 1;
      return a.displayName.localeCompare(b.displayName);
    });
  }, [channels, unreadByChannel]);

  // Sort DM peers: unread first, then alphabetical by display name
  const sortedPeers = useMemo(() => {
    return [...peers].sort((a, b) => {
      const dmA = peerChannelMap[a.id];
      const dmB = peerChannelMap[b.id];
      const ua = dmA != null ? (unreadByChannel[dmA] ?? 0) : 0;
      const ub = dmB != null ? (unreadByChannel[dmB] ?? 0) : 0;
      if (ua > 0 && ub === 0) return -1;
      if (ub > 0 && ua === 0) return 1;
      const nameA = a.display_name || a.name || "";
      const nameB = b.display_name || b.name || "";
      return nameA.localeCompare(nameB);
    });
  }, [peers, peerChannelMap, unreadByChannel]);

  const [showWorkspace, setShowWorkspace] = useState(false);
  const [showChannelOptions, setShowChannelOptions] = useState(false);
  const [workspacePos, setWorkspacePos] = useState({ top: 0, left: 0 });
  const [channelOptionsPos, setChannelOptionsPos] = useState({ top: 0, left: 0 });
  const [workspaceName, setWorkspaceName] = useState("Workspace");
  const { workspaceUpdate } = useSocket();

  // Load workspace name from API — re-run when workspace changes
  useEffect(() => {
    const wsId = currentWorkspaceId != null
      ? String(currentWorkspaceId)
      : (typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null);
    if (!wsId) return;
    api.get(`/workspaces/${wsId}`)
      .then((res: any) => {
        if (res?.ok && res?.workspace?.name) {
          setWorkspaceName(res.workspace.name);
        }
      })
      .catch(() => { });
  }, [currentWorkspaceId]);

  // React to real-time workspace name updates
  useEffect(() => {
    if (!workspaceUpdate) return;
    const wsId = currentWorkspaceId ?? (typeof window !== "undefined" ? Number(localStorage.getItem("currentWorkspaceId")) : null);
    if (workspaceUpdate.workspace_id === wsId) {
      setWorkspaceName(workspaceUpdate.name);
    }
  }, [workspaceUpdate, currentWorkspaceId]);

  const workspaceBtnRef = useRef<HTMLButtonElement>(null);
  const cogBtnRef = useRef<HTMLButtonElement>(null);
  const workspaceMenuRef = useRef<HTMLDivElement>(null);
  const channelOptionsMenuRef = useRef<HTMLDivElement>(null);

  const closeWorkspace = useCallback(() => setShowWorkspace(false), []);
  const closeChannelOptions = useCallback(() => setShowChannelOptions(false), []);

  const openDmWithPeer = useCallback(
    async (peerId: number) => {
      try {
        const wsId = currentWorkspaceId;
        if (!wsId) return;
        const res = await api.post<{ ok?: boolean; channel?: { id: number }; error?: string }>(
          "/channel/dm",
          { peer_user_id: peerId, workspace_id: wsId },
        );
        if (res?.ok === false || !res?.channel?.id) return;
        await refreshChannels();
        await refreshPeers();
        setCurrentChannel(res.channel.id);
        router.push(chatPath(res.channel.id, true));
      } catch (e) {
        console.error(e);
      }
    },
    [currentWorkspaceId, refreshChannels, refreshPeers, router, setCurrentChannel],
  );

  useClickOutside(workspaceMenuRef, closeWorkspace);
  useClickOutside(channelOptionsMenuRef, closeChannelOptions);

  const openWorkspace = () => {
    if (workspaceBtnRef.current) {
      const r = workspaceBtnRef.current.getBoundingClientRect();
      setWorkspacePos({ top: r.bottom + 4, left: r.left });
    }
    setShowWorkspace((v) => !v);
    setShowChannelOptions(false);
  };

  const openChannelOptions = () => {
    if (cogBtnRef.current) {
      const r = cogBtnRef.current.getBoundingClientRect();
      setChannelOptionsPos({ top: r.bottom + 4, left: r.left });
    }
    setShowChannelOptions((v) => !v);
    setShowWorkspace(false);
  };

  return (
    <div
      className={`${lato.className} text-[15px] h-[calc(100vh-36px)] w-full min-w-0 bg-(--bg-purple) rounded-l-md flex flex-col border-r-1 border-[#3f1a44]`}
    >
      {/* Topbar */}
      <section className="flex justify-between px-2 py-2 relative ">
        {/* Workspace name button */}
        <div className="relative">
          <button
            ref={workspaceBtnRef}
            className="v-center w-fit max-w-full px-2 item-hover cursor-pointer"
            onClick={openWorkspace}
          >
            <span className="text-lg text-ellipsis overflow-hidden mr-1 w-auto text-[18px] text-background [text-shadow:0_0_1px_#ffffff]">
              {workspaceName}
            </span>
            <Image width={8} height={8} className="w-8 h-8" src="/faAngleDown.svg" alt="Down" />
          </button>
        </div>

        {/* Right icon buttons */}
        <div className="v-center">
          <button
            ref={cogBtnRef}
            className="w-6 h-6 flex border-1 border-gray-500 rounded-md mr-1 justify-center items-center hover:bg-[rgb(49,34,52)] hover:rounded-lg cursor-pointer"
            onClick={openChannelOptions}
          >
            <Image width={13} height={13} className="w-[15px] h-[15px]" src="/faCog.svg" alt="icon" />
          </button>
          <button className="w-6 h-6 border-1 border-gray-500 rounded-md flex justify-center items-center hover:bg-[rgb(49,34,52)] hover:rounded-lg cursor-pointer">
            <Image width={13} height={13} className="w-[15px] h-[15px]" src="/faEdit.svg" alt="icon" />
          </button>
        </div>
      </section>

      {/* Portaled menus — escape overflow clipping */}
      {showWorkspace && typeof window !== "undefined" && createPortal(
        <div
          ref={workspaceMenuRef}
          className="fixed z-[9999]"
          style={{ top: workspacePos.top, left: workspacePos.left }}
        >
          <WorkspaceMenu onClose={closeWorkspace} />
        </div>,
        document.body
      )}

      {showChannelOptions && typeof window !== "undefined" && createPortal(
        <div
          ref={channelOptionsMenuRef}
          className="fixed z-[9999]"
          style={{ top: channelOptionsPos.top, left: channelOptionsPos.left }}
        >
          <ChannelOptionsMenu />
        </div>,
        document.body
      )}

      <div className="flex-1 min-h-0 overflow-y-auto px-2 text-[rgb(227,206,235,80%)]">
        <section className="header mb-3">
          {items.map((item, index) => (
            <div key={index}>
              {item.type === "divider" ? (
                <div className="my-3 border-b border-white/50"></div>
              ) : (
                <div
                  className="v-center cursor-pointer h-7 font-bold item-hover px-1"
                  onClick={() => {
                    if (item.label === "Thread") {
                      closePanel();
                      closeThread();
                      router.push("/chat/threads");
                    }
                    if (item.label === "Huddle") {
                      closePanel();
                      closeThread();
                      router.push("/chat/huddles");
                    }
                    if (item.label === "Drafts & sent") {
                      closePanel();
                      closeThread();
                      router.push("/chat/drafts");
                    }
                    if (item.label === "Directories") {
                      closePanel();
                      closeThread();
                      router.push("/chat/directories");
                    }
                  }}
                >
                  <Image
                    width={8}
                    height={8}
                    className="fa-size mr-2 rounded-sm"
                    src={item.src}
                    alt={item.label}
                  />
                  <span>{item.label}</span>
                </div>
              )}
            </div>
          ))}
        </section>
        <ChannelList type={"Channel"} channels={sortedChannels} onPlusClick={setOpen} />
        <ChannelList
          type={"DirectMsg"}
          channels={[]}
          dmPeers={sortedPeers}
          peerChannelMap={peerChannelMap}
          onOpenDmWithPeer={(id) => void openDmWithPeer(id)}
        />
        <section className="header">
          {footerItems.map((item, index) => (
            <div key={index} className={`v-center cursor-pointer font-bold h-7 item-hover px-1`}>
              <Image
                width={8}
                height={8}
                className="fa-size mr-2 rounded-sm"
                src={item.src}
                alt={item.label}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default ChatSidebar;
