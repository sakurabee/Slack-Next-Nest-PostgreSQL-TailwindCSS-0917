'use client'

// @author:Ra IlGwon

import { useState, useEffect } from 'react'
import DirectMessageItem from '../DirectMessageItem';
import ChannelDirectEmpty from './ChannelDirectEmpty';
import { useChannel } from '@/hooks/useChannel';
import { useMessage } from '@/hooks/useMessage';
import { useAuth } from '@/hooks/useAuth';
import { api } from '@/services/api';
import { useRouter } from 'next/navigation';
import { resolveMediaUrl } from '@/lib/utils';
import { chatPath } from '@/lib/channelSlug';

type ActivityFeedItem = {
    id: number;
    channel_id: number;
    channel_name: string;
    is_dm: boolean;
    sender_id: number;
    sender_name: string;
    sender_avatar: string | null;
    content: string;
    created_at: string;
    emoticon_count: number;
};

type FileItem = { name: string; meta: string; avatar: string; tag?: string; };
type Props = {
    title?: string;
    variant?: 'dm' | 'activity' | 'files';
    fileItems?: FileItem[];
};

const defaultFileItems: FileItem[] = [
    { name: "Weekly 1:1", meta: "Updated 7 months ago", avatar: "/avatar3.png", tag: "Template" },
];

function formatTime(dateStr?: string): string {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000);
    if (diffDays === 0) return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return d.toLocaleDateString([], { weekday: "long" });
    return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

function truncate(text: string, max = 60): string {
    return text.length > max ? text.slice(0, max) + "…" : text;
}


const ChannelDirectMessage = ({ title, variant = 'dm', fileItems = defaultFileItems }: Props) => {
    const [enabled, setEnabled] = useState(false);
    const [activityItems, setActivityItems] = useState<ActivityFeedItem[]>([]);
    const [activityLoading, setActivityLoading] = useState(false);

    const { peers, channels, refreshChannels, refreshPeers, setCurrentChannel } = useChannel();
    const { messagesByChannel, requestMessages } = useMessage();
    const { user } = useAuth();
    const router = useRouter();

    const selfId = user?.id != null ? Number(user.id) : null;

    const dms = channels.filter((c) => c.isDM);
    const peerChannelMap: Record<number, number> = {};
    for (const dm of dms) {
        const peer = (dm.members ?? []).find((m) => peers.some((p) => p.id === m.id));
        if (peer) peerChannelMap[peer.id] = dm.id;
    }

    // Pre-fetch last messages for all DM channels so previews are populated
    useEffect(() => {
        if (variant !== 'dm') return;
        dms.forEach((dm) => {
            if (!(dm.id in messagesByChannel)) requestMessages(dm.id);
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dms.length, variant]);

    // Fetch activity feed from backend when activity variant is shown
    useEffect(() => {
        if (variant !== 'activity') return;
        setActivityLoading(true);
        const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
        const url = wsId ? `/messages/activity?workspace_id=${wsId}` : '/messages/activity';
        api.get<{ ok: boolean; items: ActivityFeedItem[] }>(url)
            .then((res) => { if (res?.ok) setActivityItems(res.items ?? []); })
            .catch(console.error)
            .finally(() => setActivityLoading(false));
    }, [variant]);

    const getLastMessage = (channelId: number | undefined) => {
        if (!channelId) return null;
        const msgs = messagesByChannel[channelId];
        return msgs && msgs.length > 0 ? msgs[msgs.length - 1] : null;
    };

    const handleOpenDm = async (peerId: number) => {
        try {
            const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
            const res = await api.post<{ ok?: boolean; channel?: { id: number }; error?: string }>(
                "/channel/dm", { peer_user_id: peerId, workspace_id: Number(wsId) }
            );
            if (res?.ok === false || !res?.channel?.id) return;
            await refreshChannels();
            await refreshPeers();
            setCurrentChannel(res.channel.id);
            router.push(chatPath(res.channel.id, true)); // DM
        } catch (e) { console.error(e); }
    };

    const handleOpenChannel = (channelId: number) => {
        setCurrentChannel(channelId);
        router.push(chatPath(channelId, false));
    };

    const resolvedTitle = title ?? (variant === 'activity' ? 'Activity' : variant === 'files' ? 'Files' : 'Direct messages');

    const toggleBtn = (
        <button onClick={() => setEnabled(!enabled)} className={`w-10 h-5 flex items-center rounded-full transition ${enabled ? "bg-purple-500" : "bg-gray-300"}`}>
            <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition ${enabled ? "translate-x-5" : "translate-x-1"}`} />
        </button>
    );

    return (
        <div className='w-[350px] h-[430px] flex-1 overflow-y-hidden overflow-hidden bg-white rounded-xl shadow-xl border border-gray-200'>
            <div className="px-4 py-3 border-b border-gray-200 bg-white flex justify-between items-center fixed" style={{ zIndex: 100, width: '350px', borderTopLeftRadius: '5px', borderTopRightRadius: '5px' }}>
                {variant === 'activity' ? (
                    <div className="flex items-center w-full justify-between">
                        <h2 className="text-gray-900 font-semibold">{resolvedTitle}</h2>
                        <div className="flex items-center gap-2"><span className="text-sm text-gray-500">Unreads</span>{toggleBtn}</div>
                    </div>
                ) : variant === 'files' ? (
                    <div className="flex items-center w-full justify-between">
                        <h2 className="text-gray-900 font-semibold">{resolvedTitle}</h2>
                        <div className="flex items-center gap-2"><span className="text-sm text-gray-500">Starred</span>{toggleBtn}</div>
                    </div>
                ) : (
                    <div className="flex items-center w-full justify-between">
                        <h2 className="text-gray-900 font-semibold">{resolvedTitle}</h2>
                        <div className="flex items-center gap-2"><span className="text-sm text-gray-500">Unreads</span>{toggleBtn}</div>
                    </div>
                )}
            </div>

            <div className="flex-1 overflow-y-auto h-[430px]" style={{ marginTop: '50px' }}>
                {variant === 'activity' ? (
                    activityLoading ? (
                        <div className="flex items-center justify-center h-full text-gray-400 text-sm">Loading…</div>
                    ) : activityItems.length === 0 ? (
                        <div className="flex items-center justify-center h-full text-gray-400 text-sm">No recent activity.</div>
                    ) : (
                        <div className="flex flex-col">
                            {activityItems.map((item) => {
                                const avatarSrc = resolveMediaUrl(item.sender_avatar) ?? "/sidebar/init-avatar.png";
                                const contextLabel = item.is_dm ? "Direct message" : `# ${item.channel_name}`;
                                const isOwn = item.sender_id === selfId;
                                const preview = isOwn ? `You: ${truncate(item.content)}` : truncate(item.content);
                                return (
                                    <div
                                        key={item.id}
                                        className="flex items-start gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                                        onClick={() => handleOpenChannel(item.channel_id)}
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={avatarSrc} alt={item.sender_name} className="w-9 h-9 rounded-md mt-0.5 shrink-0 object-cover" />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start mb-0.5">
                                                <span className="text-xs text-gray-500 truncate">
                                                    {item.is_dm ? "Direct message" : (
                                                        <>Message in <span className="text-[#611f69] font-medium">{contextLabel}</span></>
                                                    )}
                                                </span>
                                                <span className="text-xs text-gray-400 shrink-0 ml-2">{formatTime(item.created_at)}</span>
                                            </div>
                                            <p className="text-sm font-semibold text-gray-900 leading-tight">{item.sender_name}</p>
                                            <p className="text-sm text-gray-500 truncate">{preview}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )
                ) : variant === 'files' ? (
                    <div className="flex flex-col">
                        {fileItems.map((file, i) => (
                            <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={file.avatar} alt={file.name} className="w-8 h-8 rounded-md" />
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <p className="text-sm text-gray-900 font-medium">{file.name}</p>
                                        {file.tag && <span className="text-xs bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded">{file.tag}</span>}
                                    </div>
                                    <p className="text-xs text-gray-500">{file.meta}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : enabled ? <ChannelDirectEmpty /> : (
                    peers.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400 text-sm py-8">No users in this workspace yet.</div>
                    ) : (
                        peers.map((peer) => {
                            const dmChannelId = peerChannelMap[peer.id];
                            const lastMsg = getLastMessage(dmChannelId);
                            const isOwn = lastMsg?.sender_id === selfId;
                            const preview = lastMsg ? (isOwn ? `You: ${lastMsg.content}` : lastMsg.content) : "";
                            const time = lastMsg ? formatTime(lastMsg.created_at) : "";
                            const isOnline = peer.status === "online" || peer.status === "away";
                            return (
                                <DirectMessageItem
                                    key={peer.id}
                                    name={peer.display_name || peer.name}
                                    message={preview}
                                    time={time}
                                    avatar={peer.avatar}
                                    online={isOnline}
                                    onClick={() => void handleOpenDm(peer.id)}
                                />
                            );
                        })
                    )
                )}
            </div>
        </div>
    );
}

export default ChannelDirectMessage

