"use client";

import { Lato } from "next/font/google";
import Image from "next/image";
import ChannelList from "./ChannelList";
import "./Chatsidebar.css";
import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";
import { useChannel } from "@/hooks/useChannel";
import { chatPath } from "@/lib/channelSlug";
import { useSidebarData } from "./sidebar/useSidebarData";
import { SidebarNavItems } from "./sidebar/SidebarNavItems";
import { SidebarTopbar } from "./sidebar/SidebarTopbar";

const lato = Lato({ subsets: ["latin"], weight: ["400", "700"] });

const footerItems = [
  { src: "/faApps.svg", label: "Apps" },
  { src: "/slackbot.svg", label: "Slack bot" },
];

const ChatSidebar = ({ setOpen }: { setOpen: () => void }) => {
  const router = useRouter();
  const { refreshChannels, refreshPeers, setCurrentChannel, currentWorkspaceId } = useChannel();
  const { sortedChannels, sortedPeers, peerChannelMap } = useSidebarData();

  const openDmWithPeer = useCallback(async (peerId: number) => {
    try {
      const wsId = currentWorkspaceId;
      if (!wsId) return;
      const res = await api.post<{ ok?: boolean; channel?: { id: number } }>("/channel/dm", { peer_user_id: peerId, workspace_id: wsId });
      if (res?.ok === false || !res?.channel?.id) return;
      await refreshChannels();
      await refreshPeers();
      setCurrentChannel(res.channel.id);
      router.push(chatPath(res.channel.id, true));
    } catch (e) { console.error(e); }
  }, [currentWorkspaceId, refreshChannels, refreshPeers, router, setCurrentChannel]);

  return (
    <div className={`${lato.className} text-[15px] h-[calc(100vh-36px)] w-full min-w-0 bg-(--bg-purple) rounded-l-md flex flex-col border-r-1 border-[#3f1a44]`}>
      <SidebarTopbar />
      <div className="flex-1 min-h-0 overflow-y-auto px-2 text-[rgb(227,206,235,80%)]">
        <SidebarNavItems />
        <ChannelList type={"Channel"} channels={sortedChannels} onPlusClick={setOpen} />
        <ChannelList type={"DirectMsg"} channels={[]} dmPeers={sortedPeers} peerChannelMap={peerChannelMap} onOpenDmWithPeer={(id) => void openDmWithPeer(id)} />
        <section className="header">
          {footerItems.map((item, index) => (
            <div key={index} className="v-center cursor-pointer font-bold h-7  hover:bg-[#5e3660] hover:rounded-md hover:text-gray-300 px-1">
              <Image width={8} height={8} className="fa-size mr-2 rounded-sm" src={item.src} alt={item.label} />
              <span>{item.label}</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default ChatSidebar;
