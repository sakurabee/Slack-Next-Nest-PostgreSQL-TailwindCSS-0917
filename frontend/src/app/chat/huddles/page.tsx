"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import { api } from "@/services/api";
import { resolveMediaUrl } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { chatPath } from "@/lib/channelSlug";

type WorkspaceUser = {
    id: number;
    name: string;
    display_name?: string | null;
    avatar?: string | null;
    status?: string | null;
    email: string;
};

function statusDotClass(status?: string | null) {
    switch (status) {
        case "away": return "bg-amber-400";
        case "busy": return "bg-red-500";
        case "offline": return "bg-gray-400";
        default: return "bg-emerald-500";
    }
}

function statusLabel(status?: string | null) {
    switch (status) {
        case "away": return "Away";
        case "busy": return "Busy";
        case "offline": return "Offline";
        default: return "Active";
    }
}

export default function HuddlesPage() {
    const [users, setUsers] = useState<WorkspaceUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [dismissed, setDismissed] = useState(false);
    const [hoveredUser, setHoveredUser] = useState<number | null>(null);
    const { user: self } = useAuth();
    const { channels, refreshChannels, refreshPeers, setCurrentChannel } = useChannel();
    const router = useRouter();

    const selfId = self?.id != null ? Number(self.id) : null;
    const { currentWorkspaceId } = useChannel();

    useEffect(() => {
        const wsId = currentWorkspaceId ?? (typeof window !== "undefined" ? Number(localStorage.getItem("currentWorkspaceId")) || null : null);
        if (!wsId) return;
        setLoading(true);
        api.get<{ ok: boolean; members: WorkspaceUser[] }>(`/workspaces/${wsId}/members`)
            .then((res) => {
                const list = Array.isArray(res?.members) ? res.members : [];
                // members endpoint already excludes self, but guard anyway
                setUsers(list.filter((u) => u.id !== selfId));
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [selfId, currentWorkspaceId]);

    const publicChannels = channels.filter((c) => !c.isDM && !c.is_private);

    const handleStartDm = async (peerId: number) => {
        try {
            const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
            const res = await api.post<{ ok?: boolean; channel?: { id: number } }>(
                "/channel/dm", { peer_user_id: peerId, workspace_id: Number(wsId) }
            );
            if (!res?.channel?.id) return;
            await refreshChannels();
            await refreshPeers();
            setCurrentChannel(res.channel.id);
            router.push(chatPath(res.channel.id, true)); // DM
        } catch (e) { console.error(e); }
    };

    return (
        <div className="h-full overflow-y-auto bg-[#F8F8F8]">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200">
                <h1 className="text-[18px] font-bold text-[#1d1c1d]">Huddles</h1>
                <button className="flex items-center gap-2 px-3 py-1 border border-gray-300 rounded-md text-[14px] font-semibold text-[#1d1c1d] hover:bg-gray-100 transition-colors">
                    + New Huddle
                </button>
            </div>

            {/* <div className="px-6 py-5 space-y-8"> */}
            {/* Hero banner */}
            {!dismissed && (
                <div className="relative bg-[#d8fddcab] p-15 flex items-center justify-between overflow-hidden">
                    <button
                        onClick={() => setDismissed(true)}
                        className="absolute top-5 right-6 text-gray-500 hover:text-gray-700 text-lg font-bold leading-none cursor-pointer"
                        aria-label="Dismiss"
                    >✕</button>
                    <div className=" ">
                        <h2 className="text-[22px] font-black text-[#1d1c1d] mb-2">
                            Instantly connect over audio or video
                        </h2>
                        <p className="text-[14px] text-gray-600 mb-4">
                            Talk it out in real time on a huddle, with screen-sharing, expressive reactions and a message thread that automatically saves for later reference.
                        </p>
                        <button className="flex items-center gap-2 px-4 py-2 bg-[#007a5a] hover:bg-[#148567] text-white rounded-md text-[14px] font-semibold transition-colors cursor-pointer">
                            🎧 Start a Huddle
                        </button>
                    </div>
                    {/* Decorative illustration placeholder */}
                    {/* <div className="w-[220px] h-[140px] rounded-xl bg-[#7c3aed] flex items-center justify-center shrink-0 overflow-hidden">
                            <div className="flex gap-2 items-end px-3">
                                <div className="w-12 h-12 rounded-full bg-[#f59e0b] flex items-center justify-center text-2xl">👤</div>
                                <div className="w-14 h-14 rounded-full bg-[#ec4899] flex items-center justify-center text-2xl">👤</div>
                                <div className="w-12 h-12 rounded-full bg-[#10b981] flex items-center justify-center text-2xl">👤</div>
                            </div>
                        </div> */}
                </div>
            )}

            {/* Direct messages section */}
            <div className=" p-5">
                <h2 className="text-[15px] font-semibold text-[#1d1c1d] mb-3">
                    Direct messages — <span className="font-normal text-gray-800">Talk privately 1:1 with someone</span>
                </h2>

                {loading ? (
                    <div className="text-sm text-gray-400 py-4">Loading users…</div>
                ) : users.length === 0 ? (
                    <div className="text-sm text-gray-400 py-4">No other users in this workspace yet.</div>
                ) : (
                    <div className="grid grid-cols-3 gap-3">
                        {users.map((u) => {
                            const avatarSrc = resolveMediaUrl(u.avatar) ?? "/sidebar/init-avatar.png";
                            const label = u.display_name || u.name;
                            const isHovered = hoveredUser === u.id;
                            return (
                                <div
                                    key={u.id}
                                    className="relative bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                                    onMouseEnter={() => setHoveredUser(u.id)}
                                    onMouseLeave={() => setHoveredUser(null)}
                                    onClick={() => handleStartDm(u.id)}
                                >
                                    {/* Avatar area */}
                                    <div className="h-[120px] bg-gray-100 flex items-center justify-center overflow-hidden">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={avatarSrc}
                                            alt={label}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    {/* Info row */}
                                    <div className="px-3 py-2 flex items-center justify-between">
                                        <div className="flex items-center gap-1.5 min-w-0">
                                            <span className="text-[14px] font-semibold text-[#1d1c1d] truncate">{label}</span>
                                            <span className={`w-2 h-2 rounded-full shrink-0 ${statusDotClass(u.status)}`} />
                                        </div>
                                        {isHovered && (
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleStartDm(u.id); }}
                                                className="shrink-0 ml-2 px-2 py-1 border border-gray-300 rounded text-[12px] font-medium text-[#1d1c1d] hover:bg-gray-100 transition-colors"
                                            >
                                                Start Huddle
                                            </button>
                                        )}
                                    </div>
                                    <div className="px-3 pb-2 text-[12px] text-gray-500">{statusLabel(u.status)}</div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Channels section */}
            <div className="p-5">
                <h2 className="text-[15px] font-semibold text-[#1d1c1d] mb-3">
                    Channels — <span className="font-normal text-gray-800">Meet with a whole team, or just let people drop in and out</span>
                </h2>
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                    {publicChannels.length === 0 ? (
                        <div className="px-4 py-3 text-sm text-gray-400">No public channels yet.</div>
                    ) : (
                        publicChannels.map((ch) => (
                            <div
                                key={ch.id}
                                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
                                onClick={() => { setCurrentChannel(ch.id); router.push(chatPath(ch.id, false)); }}
                            >
                                <span className="text-[16px] text-gray-500 font-bold">#</span>
                                <span className="text-[15px] text-[#1d1c1d] font-medium">#{ch.displayName}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
        // </div>
    );
}
