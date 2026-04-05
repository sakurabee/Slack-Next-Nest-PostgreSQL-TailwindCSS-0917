'use client';

import { useState, useEffect } from 'react';
import { useChannel } from '@/hooks/useChannel';
import { useMessage } from '@/hooks/useMessage';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { resolveMediaUrl } from '@/lib/utils';
import { chatPath } from '@/lib/channelSlug';
import { api } from '@/services/api';
import { usePanel } from '@/providers/panelProvider';
import Image from 'next/image';

function formatTime(dateStr?: string): string {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000);
    if (diffDays === 0) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return d.toLocaleDateString([], { weekday: 'long' });
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

export default function DMsPanel() {
    const [search, setSearch] = useState('');
    const [unreadsOnly, setUnreadsOnly] = useState(false);
    const { peers, channels, refreshChannels, refreshPeers, setCurrentChannel, currentWorkspaceId } = useChannel();
    const { messagesByChannel, requestMessages, unreadByChannel } = useMessage();
    const { user } = useAuth();
    const router = useRouter();
    const { closeSidebarPanel } = usePanel();

    const selfId = user?.id != null ? Number(user.id) : null;
    const dms = channels.filter((c) => c.isDM);

    const peerChannelMap: Record<number, number> = {};
    for (const dm of dms) {
        const peer = (dm.members ?? []).find((m) => peers.some((p) => p.id === m.id));
        if (peer) peerChannelMap[peer.id] = dm.id;
    }

    useEffect(() => {
        dms.forEach((dm) => {
            if (!(dm.id in messagesByChannel)) requestMessages(dm.id);
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dms.length]);

    const getLastMessage = (channelId: number | undefined) => {
        if (!channelId) return null;
        const msgs = messagesByChannel[channelId];
        return msgs && msgs.length > 0 ? msgs[msgs.length - 1] : null;
    };

    const handleOpenDm = async (peerId: number) => {
        try {
            const wsId = currentWorkspaceId;
            if (!wsId) return;
            const res = await api.post<{ ok?: boolean; channel?: { id: number }; error?: string }>(
                '/channel/dm', { peer_user_id: peerId, workspace_id: wsId }
            );
            if (res?.ok === false || !res?.channel?.id) return;
            await refreshChannels();
            await refreshPeers();
            setCurrentChannel(res.channel.id);
            closeSidebarPanel();
            router.push(chatPath(res.channel.id, true));
        } catch (e) { console.error(e); }
    };

    const filteredPeers = peers.filter((p) => {
        const name = (p.display_name || p.name).toLowerCase();
        if (search && !name.includes(search.toLowerCase())) return false;
        if (unreadsOnly) {
            const chId = peerChannelMap[p.id];
            if (!chId || !unreadByChannel[chId]) return false;
        }
        return true;
    });

    // Sort by last message time desc
    const sortedPeers = [...filteredPeers].sort((a, b) => {
        const aMsg = getLastMessage(peerChannelMap[a.id]);
        const bMsg = getLastMessage(peerChannelMap[b.id]);
        if (!aMsg && !bMsg) return 0;
        if (!aMsg) return 1;
        if (!bMsg) return -1;
        return new Date(bMsg.created_at).getTime() - new Date(aMsg.created_at).getTime();
    });

    return (
        <div className="flex h-full">
            {/* Left panel: DM list */}
            <div className="w-[280px] shrink-0 bg-[#3b0f3c] flex flex-col h-full border-r border-[#4a1a4b]">
                <div className="px-4 pt-4 pb-2 flex items-center justify-between">
                    <h2 className="text-white font-bold text-lg">Direct messages</h2>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-300">Unreads</span>
                        <button
                            onClick={() => setUnreadsOnly(!unreadsOnly)}
                            className={`w-9 h-5 flex items-center rounded-full transition ${unreadsOnly ? 'bg-purple-400' : 'bg-gray-500'}`}
                        >
                            <div className={`w-4 h-4 bg-white rounded-full shadow transform transition ${unreadsOnly ? 'translate-x-4' : 'translate-x-0.5'}`} />
                        </button>
                        <button className="text-gray-300 hover:text-white ml-1">
                            <Image src="/faEdit.svg" alt="new dm" width={16} height={16} className="brightness-0 invert opacity-70" />
                        </button>
                    </div>
                </div>

                {/* Search */}
                <div className="px-3 pb-2">
                    <div className="flex items-center bg-[#4a1a4b] rounded px-2 py-1 gap-2">
                        <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Find a DM"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-transparent text-sm text-white placeholder-gray-400 outline-none w-full"
                        />
                    </div>
                </div>

                {/* DM list */}
                <div className="flex-1 overflow-y-auto">
                    {sortedPeers.length === 0 ? (
                        <div className="flex items-center justify-center h-32 text-gray-400 text-sm px-4 text-center">
                            {search ? 'No results found.' : 'No direct messages yet.'}
                        </div>
                    ) : (
                        sortedPeers.map((peer) => {
                            const dmChannelId = peerChannelMap[peer.id];
                            const lastMsg = getLastMessage(dmChannelId);
                            const isOwn = lastMsg?.sender_id === selfId;
                            const preview = lastMsg ? (isOwn ? `You: ${lastMsg.content}` : lastMsg.content) : '';
                            const time = lastMsg ? formatTime(lastMsg.created_at) : '';
                            const isOnline = peer.status === 'online' || peer.status === 'away';
                            const unread = dmChannelId ? (unreadByChannel[dmChannelId] ?? 0) : 0;
                            const avatarSrc = resolveMediaUrl(peer.avatar) ?? '/sidebar/init-avatar.png';

                            return (
                                <div
                                    key={peer.id}
                                    className="flex items-center gap-3 px-3 py-2 hover:bg-[#4a1a4b] cursor-pointer"
                                    onClick={() => void handleOpenDm(peer.id)}
                                >
                                    <div className="relative shrink-0">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={avatarSrc} alt={peer.name} className="w-9 h-9 rounded-md object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/sidebar/init-avatar.png'; }} />
                                        <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#3b0f3c] ${isOnline ? 'bg-green-400' : 'bg-gray-500'}`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-baseline">
                                            <span className="text-sm font-semibold text-white truncate">{peer.display_name || peer.name}</span>
                                            {time && <span className="text-xs text-gray-400 shrink-0 ml-1">{time}</span>}
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <p className="text-xs text-gray-400 truncate">{preview || peer.email}</p>
                                            {unread > 0 && (
                                                <span className="ml-1 shrink-0 bg-white text-[#3b0f3c] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">{unread}</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            {/* Right: empty state */}
            <div className="flex-1 flex items-center justify-center bg-white">
                <div className="flex flex-col items-center gap-4 text-gray-400">
                    <Image src="/sidebar/dmmessage.svg" alt="" width={80} height={80} className="opacity-20" />
                    <p className="text-sm">Select a conversation to start messaging</p>
                </div>
            </div>
        </div>
    );
}
