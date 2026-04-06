"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import { api } from "@/services/api";
import { useRouter } from "next/navigation";
import { chatPath } from "@/lib/channelSlug";
import { HuddleUserCard } from "./components/HuddleUserCard";

type WorkspaceUser = { id: number; name: string; display_name?: string | null; avatar?: string | null; status?: string | null; email: string };

export default function HuddlesPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState<WorkspaceUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const [hoveredUser, setHoveredUser] = useState<number | null>(null);
  const [hoveredChannel, setHoveredChannel] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const { channels, refreshChannels, refreshPeers, setCurrentChannel, currentWorkspaceId } = useChannel();
  const router = useRouter();
  const selfId = user?.id != null ? Number(user.id) : null;

  useEffect(() => {
    const wsId = currentWorkspaceId ?? (typeof window !== "undefined" ? Number(localStorage.getItem("currentWorkspaceId")) || null : null);
    if (!wsId) return;
    setLoading(true);
    api.get<{ ok: boolean; members: WorkspaceUser[] }>(`/workspaces/${wsId}/members`)
      .then((res) => setUsers(Array.isArray(res?.members) ? res.members.filter((u) => u.id !== selfId) : []))
      .catch(console.error).finally(() => setLoading(false));
  }, [selfId, currentWorkspaceId]);

  useEffect(() => {
    setMounted(true);
    fetch("/api/images").then(async (res) => { if (!res.ok) throw new Error(); return res.json(); }).then(setImages).catch(console.error);
  }, []);

  const getBgImage = (userId: number) => images.length === 0 ? "/JunCen-Birdsong.jpg" : images[userId % images.length];

  const handleStartDm = async (peerId: number) => {
    try {
      const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
      const res = await api.post<{ ok?: boolean; channel?: { id: number } }>("/channel/dm", { peer_user_id: peerId, workspace_id: Number(wsId) });
      if (!res?.channel?.id) return;
      await refreshChannels(); await refreshPeers();
      setCurrentChannel(res.channel.id); router.push(chatPath(res.channel.id, true));
    } catch (e) { console.error(e); }
  };

  const publicChannels = channels.filter((c) => !c.isDM && !c.is_private);

  return (
    <div className="h-full overflow-y-auto bg-[#F8F8F8]">
      <div className="bg-white border-gray-200">
        <div className="flex items-center justify-between w-[920px] mx-auto py-3">
          <h1 className="text-[18px] font-bold text-[#1d1c1d]">Huddles</h1>
          <button className="flex items-center gap-2 px-3 py-1 border border-gray-300 rounded-md text-[14px] font-semibold text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer">+ New Huddle</button>
        </div>
      </div>
      {!dismissed && (
        <div className="relative bg-[#d8fddcab] w-full py-10">
          <div className="w-[900px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 overflow-hidden">
            <button onClick={() => setDismissed(true)} className="absolute top-5 right-6 text-gray-500 hover:text-gray-700 text-lg font-bold leading-none cursor-pointer" aria-label="Dismiss">✕</button>
            <div>
              <h2 className="text-[22px] font-black text-[#1d1c1d] mb-2">Instantly connect over audio or video</h2>
              <p className="text-[14px] text-gray-600 mb-4">Talk it out in real time on a huddle, with screen-sharing, expressive reactions and a message thread that automatically saves for later reference.</p>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#007a5a] hover:bg-[#148567] text-white rounded-md text-[14px] font-semibold transition-colors cursor-pointer">🎧 Start a Huddle</button>
            </div>
            <div className="w-100 h-auto cursor-pointer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/huddle.gif" alt="" className="rounded-2xl" suppressHydrationWarning />
            </div>
          </div>
        </div>
      )}
      <div className="w-[900px] mx-auto py-5">
        <h2 className="text-[115px] font-semibold text-[#1d1c1d] mb-3">Direct messages — <span className="font-normal text-gray-800">Talk privately 1:1 with someone</span></h2>
        {loading ? <div className="text-sm text-gray-400 py-4">Loading users…</div>
          : users.length === 0 ? <div className="text-sm text-gray-400 py-4">No other users in this workspace yet.</div>
            : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {users.map((u) => (
                  <HuddleUserCard key={u.id} user={u} selfAvatar={user?.avatar} bgImage={mounted ? getBgImage(u.id) : "/JunCen-Birdsong.jpg"} isHovered={hoveredUser === u.id} onHover={setHoveredUser} onClick={() => handleStartDm(u.id)} />
                ))}
              </div>
            )}
      </div>
      <div className="w-[900px] mx-auto py-5">
        <h2 className="text-[15px] font-semibold text-[#1d1c1d] mb-3">Channels — <span className="font-normal text-gray-800">Meet with a whole team, or just let people drop in and out</span></h2>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
          {publicChannels.length === 0 ? <div className="px-4 py-3 text-sm text-gray-400">No public channels yet.</div>
            : publicChannels.map((ch) => (
              <div key={ch.id} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors" onMouseEnter={() => setHoveredChannel(ch.id)} onMouseLeave={() => setHoveredChannel(null)} onClick={() => { setCurrentChannel(ch.id); router.push(chatPath(ch.id, false)); }}>
                <div className="flex items-center gap-2">
                  <span className="text-[22px] text-gray-500 bg-gray-200 rounded-lg px-3 py-1 font-bold">#</span>
                  <span className="text-[15px] text-[#1d1c1d] font-bold">#{ch.displayName}</span>
                </div>
                {hoveredChannel === ch.id && <button onClick={(e) => e.stopPropagation()} className="shrink-0 px-3 py-1.5 border border-gray-300 rounded-lg text-[15px] font-sans font-bold text-[#312f31] cursor-pointer hover:shadow transition-colors">Start Huddle</button>}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
