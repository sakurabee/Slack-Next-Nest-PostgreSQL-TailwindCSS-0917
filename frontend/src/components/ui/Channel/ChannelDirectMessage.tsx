'use client'

// @author:Ra IlGwon

import { useState, useEffect } from 'react';
import DirectMessageItem from '../DirectMessageItem';
import { useChannel } from '@/hooks/useChannel';
import { useMessage } from '@/hooks/useMessage';
import { useAuth } from '@/hooks/useAuth';
import { api } from '@/services/api';
import { useRouter } from 'next/navigation';
import { chatPath } from '@/lib/channelSlug';
import { ActivityView } from './ChannelDirectMessage/ActivityView';
import { FilesView } from './ChannelDirectMessage/FilesView';
import { ActivityFeedItem, WorkspaceFile, formatTime } from './ChannelDirectMessage/dmUtils';

type Props = { title?: string; variant?: 'dm' | 'activity' | 'files' };

const ChannelDirectMessage = ({ title, variant = 'dm' }: Props) => {
    const [enabled, setEnabled] = useState(false);
    const [activityItems, setActivityItems] = useState<ActivityFeedItem[]>([]);
    const [activityLoading, setActivityLoading] = useState(false);
    const [workspaceFiles, setWorkspaceFiles] = useState<WorkspaceFile[]>([]);
    const [filesLoading, setFilesLoading] = useState(false);

    const { peers, channels, refreshChannels, refreshPeers, setCurrentChannel, currentWorkspaceId } = useChannel();
    const { messagesByChannel, requestMessages, unreadByChannel } = useMessage();
    const { user } = useAuth();
    const router = useRouter();
    const selfId = user?.id != null ? Number(user.id) : null;

    const dms = channels.filter((c) => c.isDM);
    const peerChannelMap: Record<number, number> = {};
    for (const dm of dms) {
        const peer = (dm.members ?? []).find((m) => peers.some((p) => p.id === m.id));
        if (peer) peerChannelMap[peer.id] = dm.id;
    }

    useEffect(() => {
        if (variant !== 'dm') return;
        dms.forEach((dm) => { if (!(dm.id in messagesByChannel)) requestMessages(dm.id); });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dms.length, variant]);

    useEffect(() => {
        if (variant !== 'activity') return;
        setActivityLoading(true);
        const wsId = currentWorkspaceId ?? (typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null);
        api.get<{ ok: boolean; items: ActivityFeedItem[] }>(wsId ? `/messages/activity?workspace_id=${wsId}` : '/messages/activity')
            .then((res) => { if (res?.ok) setActivityItems(res.items ?? []); })
            .catch(console.error).finally(() => setActivityLoading(false));
    }, [variant, currentWorkspaceId]);

    useEffect(() => {
        if (variant !== 'files') return;
        const wsId = currentWorkspaceId ?? (typeof window !== "undefined" ? Number(localStorage.getItem("currentWorkspaceId")) || null : null);
        if (!wsId) return;
        setFilesLoading(true);
        api.get<{ ok: boolean; files: WorkspaceFile[] }>(`/messages/workspace-files?workspace_id=${wsId}`)
            .then((res) => { if (res?.ok) setWorkspaceFiles(res.files ?? []); })
            .catch(console.error).finally(() => setFilesLoading(false));
    }, [variant, currentWorkspaceId]);

    const getLastMessage = (channelId: number | undefined) => {
        if (!channelId) return null;
        const msgs = messagesByChannel[channelId];
        return msgs && msgs.length > 0 ? msgs[msgs.length - 1] : null;
    };

    const handleOpenDm = async (peerId: number) => {
        try {
            const wsId = currentWorkspaceId;
            if (!wsId) return;
            const res = await api.post<{ ok?: boolean; channel?: { id: number } }>("/channel/dm", { peer_user_id: peerId, workspace_id: wsId });
            if (res?.ok === false || !res?.channel?.id) return;
            await refreshChannels(); await refreshPeers();
            setCurrentChannel(res.channel.id); router.push(chatPath(res.channel.id, true));
        } catch (e) { console.error(e); }
    };

    const resolvedTitle = title ?? (variant === 'activity' ? 'Activity' : variant === 'files' ? 'Files' : 'Direct messages');
    const toggleBtn = (
        <button onClick={() => setEnabled(!enabled)} className={`w-7 h-[18px] flex items-center rounded-full border border-[#454447] transition ${enabled ? "bg-purple-500" : "bg-white"}`}>
            <div className={`w-3 h-3 bg-[#454447] mx-0 rounded-full shadow-md transform transition ${enabled ? "translate-x-5" : "translate-x-1"}`} />
        </button>
    );

    return (
        <div className='w-[330px] h-[630px] flex flex-col overflow-y-hidden overflow-hidden bg-white rounded-xl shadow-xl border border-[#E2E2E2]'>
            <div className="px-4 py-3 h-[45px] bg-white flex justify-between items-center border-b border-[#E2E2E2]">
                <div className="flex items-center w-full justify-between">
                    <h2 className="text-gray-900 font-semibold">{resolvedTitle}</h2>
                    <div className="flex items-center gap-2">
                        <span className="text-[12px] font-bold text-[#454447]">{variant === 'files' ? 'Starred' : 'Unreads'}</span>
                        {toggleBtn}
                    </div>
                </div>
            </div>

            <div className="flex flex-col overflow-y-auto h-[585px]">
                {variant === 'activity' && (
                    <ActivityView
                        items={activityItems}
                        loading={activityLoading}
                        selfId={selfId}
                        highlight={enabled}
                        onOpenChannel={(id) => { setCurrentChannel(id); router.push(chatPath(id, false)); }}
                    />
                )}
                {variant === 'files' && (
                    <FilesView files={workspaceFiles} loading={filesLoading} starredOnly={enabled} />
                )}
                {variant === 'dm' && (
                    peers.length === 0
                        ? <div className="flex flex-col items-center justify-center h-full text-gray-400 text-sm py-8">No users in this workspace yet.</div>
                        : peers
                            .filter((peer) => {
                                if (!enabled) return true;
                                const chId = peerChannelMap[peer.id];
                                return chId != null && (unreadByChannel[chId] ?? 0) > 0;
                            })
                            .map((peer) => {
                                const dmChannelId = peerChannelMap[peer.id];
                                const lastMsg = getLastMessage(dmChannelId);
                                const isOwn = lastMsg?.sender_id === selfId;
                                return (
                                    <DirectMessageItem
                                        key={peer.id}
                                        name={peer.display_name || peer.name}
                                        message={lastMsg ? (isOwn ? `You: ${lastMsg.content}` : lastMsg.content) : ""}
                                        time={lastMsg ? formatTime(lastMsg.created_at) : ""}
                                        avatar={peer.avatar}
                                        online={peer.status === "online" || peer.status === "away"}
                                        highlight={enabled}
                                        onClick={() => void handleOpenDm(peer.id)}
                                    />
                                );
                            })
                )}
            </div>
        </div>
    );
};

export default ChannelDirectMessage;
