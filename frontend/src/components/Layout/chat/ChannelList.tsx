"use client";

import { useChannel } from "@/hooks/useChannel";
import { useMessage } from "@/hooks/useMessage";
import type { ChannelMember, Channel } from "@/providers/channelProvider";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { chatPath } from "@/lib/channelSlug";
import { DmPeerItem } from "./ChannelList/DmPeerItem";
import { lato } from "@/lib/fonts";
import { useWorkspaceState } from "@/components/Layout/chat/sidebar/useWorkspaceState";
import InvitePeopleModal from "@/components/ui/Modal/InvitePeopleModal";
type Props = {
  type: string; channels: Channel[]; onInviteClick?: () => void; onPlusClick?: () => void; onStartDmClick?: () => void;
  dmPeers?: ChannelMember[]; onOpenDmWithPeer?: (userId: number) => void; peerChannelMap?: Record<number, number>;
};

function formatUnread(n: number): string { return n > 99 ? "99+" : String(n); }

const ChannelList = ({ type, channels, onPlusClick, onStartDmClick, onInviteClick, dmPeers, onOpenDmWithPeer, peerChannelMap }: Props) => {
  const [hover, setHover] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();
  const { currentChannel, setCurrentChannel } = useChannel();
  const { unreadByChannel } = useMessage();
  const [showInvitePeopelModal, setShowInvitePeopelModal] = useState(false)
  const { workspaceInitial, workspaceId, workspaceName, workspaceAvatar, setWorkspaceName, setWorkspaceInitial, setWorkspaceAvatar, isWorkspaceAdmin, userId } = useWorkspaceState()

  return (
    <div>
      <div
        className={`v-center justify-between h-7  hover:bg-[#5e3660] hover:rounded-md hover:text-gray-300 px-1 ${lato.className} cursor-pointer`}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div className="v-center flex-1" onClick={() => setCollapsed(!collapsed)}>
          <Image width={8} height={8} className="fa-size mr-2" src={hover ? "/faCollapse.svg" : `/fa${type}s.svg`} alt="channels" />
          <span className="text-gray-300 font-semibold">{type === "DirectMsg" ? "Direct messages" : `${type}s`}</span>
        </div>
        {hover && (
          <div className="v-center gap-0.5">
            {type === "Channel" && onPlusClick && <button type="button" className="w-6 h-6 p-0 flex items-center justify-center text-[17px] hover:rounded-sm hover:bg-[#7c5980] cursor-pointer" onClick={() => onPlusClick()}>+</button>}
            {type === "DirectMsg" && <button type="button" className="w-6 h-6 p-0 flex items-center justify-center text-[17px] hover:rounded-sm hover:bg-[#7c5980] hover:shadow-lg cursor-pointer" onClick={() => setShowInvitePeopelModal(true)}>+</button>}
            {/* <button type="button" className="channel-action"><Image width={16} height={16} className="fa-size rotate-90" src="/plus.svg" alt="more" /></button> */}
            <button type="button" className="w-6 h-6 p-0 flex items-center justify-center text-[17px] hover:rounded-sm hover:bg-[#7c5980] cursor-pointer"><Image width={14} height={14} className="fa-size rotate-90 cursor-pointer" src="/icons/threedots.svg" alt="more" /></button>
          </div>
        )}
      </div>

      {/*Common ChannelList field */}

      {!collapsed && type !== "DirectMsg" && channels.map((channel) => {
        const isMember = channel.is_member !== false;
        const isPrivate = !!channel.is_private;
        return (
          <div key={channel.id} title={!isMember ? "You don't have access to this private channel" : undefined}
            className={`v-center h-7 px-1 pl-4 hover:bg-[#5e3660] hover:rounded-md hover:text-gray-300  ${isMember ? "cursor-pointer" : "cursor-not-allowed opacity-60"} ${currentChannel === channel.id ? "selected text-[#f8f8f8] rounded-lg" : ""}`}
            onClick={() => { if (!isMember) return; setCurrentChannel(channel.id); router.push(chatPath(channel.id, channel.isDM)); }}>
            {isPrivate ? (
              <svg className="fa-size mr-2 shrink-0" width="8" height="8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z" /></svg>
            ) : (
              <Image width={8} height={8} className="fa-size mr-2" src="/faChannel.svg" alt="channel" />
            )}
            <span className={`truncate font-semibold min-w-0 flex-1`}>{channel.displayName}</span>
            {isMember && (unreadByChannel[channel.id] ?? 0) > 0 && (
              <span className="ml-2 inline-flex min-w-[18px] h-[18px] px-1 items-center justify-center rounded-full bg-[#e9bcfa] text-[11px] text-white font-semibold">{formatUnread(unreadByChannel[channel.id] ?? 0)}</span>
            )}
          </div>
        );
      })}
      {!collapsed && type !== "DirectMsg" && (
        <div
          className="v-center h-7 w-full hover:bg-[#5e3660] hover:rounded-md hover:text-gray-300 px-1 pl-4  hover:bg-[#5e3660] hover:rounded-md hover:text-gray-300 cursor-pointer text-gray-300"
          onClick={() => onPlusClick?.()}
        >
          <div className="bg-[#6e4970] w-fit p-0.5 rounded-sm mr-2">
            <Image width={12} height={12} className="" src="/faPlus.svg" alt="add channel" />
          </div>
          <span className="text-gray-300 font-semibold">Add channels</span>
        </div>
      )}
      {/* DM channelList field*/}
      {!collapsed && type === "DirectMsg" && (dmPeers ?? []).map((peer) => {
        const dmChannelId = peerChannelMap?.[peer.id];
        return <DmPeerItem key={`peer-${peer.id}`} peer={peer} isActive={dmChannelId != null && currentChannel === dmChannelId} unread={dmChannelId != null ? (unreadByChannel[dmChannelId] ?? 0) : 0} onClick={() => onOpenDmWithPeer?.(peer.id)} />;
      })}
      {!collapsed && type === "DirectMsg" && (
        <div
          className="v-center h-7  hover:bg-[#5e3660] hover:rounded-md hover:text-gray-300 px-1 pl-4  hover:bg-[#5e3660] hover:rounded-md hover:text-gray-300 cursor-pointer text-gray-300"
          onClick={() => setShowInvitePeopelModal(true)}
        >
          <div className="bg-[#6e4970] w-fit p-0.5 rounded-sm mr-3">
            <Image width={12} height={12} className="" src="/faPlus.svg" alt="invite" />
          </div>
          <span className="text-gray-300 font-semibold">Invite people</span>
        </div>
      )}
      <div className="text-gray-950">
        <InvitePeopleModal modal={showInvitePeopelModal} onClose={() => setShowInvitePeopelModal(false)} workspaceId={workspaceId} workspaceName={workspaceName} />
      </div>
    </div>  
  );
};

export default ChannelList;
