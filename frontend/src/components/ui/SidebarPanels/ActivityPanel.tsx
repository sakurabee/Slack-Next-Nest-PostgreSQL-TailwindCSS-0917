'use client';

import { useState, useEffect } from 'react';
import { useChannel } from '@/hooks/useChannel';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { resolveMediaUrl } from '@/lib/utils';
import { chatPath } from '@/lib/channelSlug';
import { api } from '@/services/api';
import { usePanel } from '@/providers/panelProvider';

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

function formatTime(dateStr?: string): string {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 60) return `${diffMins} mins`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return d.toLocaleDateString([], { weekday: 'long' });
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

function groupByDate(items: ActivityFeedItem[]): { label: string; items: ActivityFeedItem[] }[] {
    const groups: Record<string, ActivityFeedItem[]> = {};
    const now = new Date();
    for (const item of items) {
        const d = new Date(item.created_at);
        const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000);
        const label = diffDays === 0 ? 'Today' : diffDays === 1 ? 'Yesterday' : d.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });
        if (!groups[label]) groups[label] = [];
        groups[label].push(item);
    }
    return Object.entries(groups).map(([label, items]) => ({ label, items }));
}

function truncate(text: string, max = 80): string {
    return text.length > max ? text.slice(0, max) + '…' : text;
}

export default function ActivityPanel() {
    const [tab, setTab] = useState<'all' | 'dms'>('all');
    const [unreadsOnly, setUnreadsOnly] = useState(false);
    const [items, setItems] = useState<ActivityFeedItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState<ActivityFeedItem | null>(null);

    const { currentWorkspaceId, setCurrentChannel } = useChannel();
    const { user } = useAuth();
    const router = useRouter();
    const { closeSidebarPanel } = usePanel();
    const selfId = user?.id != null ? Number(user.id) : null;

    useEffect(() => {
        setLoading(true);
        const wsId = currentWorkspaceId ?? (typeof window !== 'undefined' ? localStorage.getItem('currentWorkspaceId') : null);
        const url = wsId ? `/messages/activity?workspace_id=${wsId}` : '/messages/activity';
        api.get<{ ok: boolean; items: ActivityFeedItem[] }>(url)
            .then((res) => { if (res?.ok) setItems(res.items ?? []); })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [currentWorkspaceId]);

    const filtered = items.filter((item) => {
        if (tab === 'dms' && !item.is_dm) return false;
        return true;
    });

    const groups = groupByDate(filtered);

    const handleOpen = (item: ActivityFeedItem) => {
        setCurrentChannel(item.channel_id);
        closeSidebarPanel();
        router.push(chatPath(item.channel_id, item.is_dm));
    };

    return (
        <div className="flex h-full">
            {/* Left: activity list */}
            <div className="w-[340px] shrink-0 bg-white flex flex-col h-full border-r border-gray-200">
                {/* Header */}
                <div className="px-4 pt-4 pb-2 border-b border-gray-200">
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="text-gray-900 font-bold text-lg">Activity</h2>
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                    </div>
                    {/* Tabs */}
                    <div className="flex items-center gap-1">
                        <button
                            onClick={() => setTab('all')}
                            className={`px-3 py-1 rounded text-sm font-medium transition ${tab === 'all' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                        >All</button>
                        <button
                            onClick={() => setTab('dms')}
                            className={`px-3 py-1 rounded text-sm font-medium transition ${tab === 'dms' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                        >DMs</button>
                        <button className="px-2 py-1 text-gray-400 hover:text-gray-600 text-lg leading-none">+</button>
                        <div className="ml-auto flex items-center gap-2">
                            <span className="text-xs text-gray-500">Unreads</span>
                            <button
                                onClick={() => setUnreadsOnly(!unreadsOnly)}
                                className={`w-9 h-5 flex items-center rounded-full transition ${unreadsOnly ? 'bg-purple-500' : 'bg-gray-300'}`}
                            >
                                <div className={`w-4 h-4 bg-white rounded-full shadow transform transition ${unreadsOnly ? 'translate-x-4' : 'translate-x-0.5'}`} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto">
                    {loading ? (
                        <div className="flex items-center justify-center h-32 text-gray-400 text-sm">Loading…</div>
                    ) : filtered.length === 0 ? (
                        <div className="flex items-center justify-center h-32 text-gray-400 text-sm">No recent activity.</div>
                    ) : (
                        groups.map(({ label, items: groupItems }) => (
                            <div key={label}>
                                {label !== 'Today' && (
                                    <div className="px-4 py-2 text-xs font-semibold text-gray-400 bg-gray-50 border-b border-gray-100">{label}</div>
                                )}
                                {groupItems.map((item) => {
                                    const avatarSrc = resolveMediaUrl(item.sender_avatar) ?? '/sidebar/init-avatar.png';
                                    const isOwn = item.sender_id === selfId;
                                    const preview = isOwn ? `You: ${truncate(item.content)}` : truncate(item.content);
                                    const isSelected = selected?.id === item.id;
                                    return (
                                        <div
                                            key={item.id}
                                            className={`flex items-start gap-3 px-4 py-3 border-b border-gray-100 cursor-pointer ${isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                                            onClick={() => { setSelected(item); handleOpen(item); }}
                                        >
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={avatarSrc} alt={item.sender_name} className="w-9 h-9 rounded-md mt-0.5 shrink-0 object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/sidebar/init-avatar.png'; }} />
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start mb-0.5">
                                                    <span className="text-xs text-gray-500 truncate">
                                                        {item.is_dm ? 'DM' : <><span className="text-[#611f69] font-medium">{item.channel_name}</span></>}
                                                    </span>
                                                    <span className="text-xs text-gray-400 shrink-0 ml-2">{formatTime(item.created_at)}</span>
                                                </div>
                                                <p className="text-sm font-semibold text-gray-900 leading-tight">{item.sender_name}</p>
                                                <p className="text-sm text-gray-500 truncate">{preview}</p>
                                                {item.emoticon_count > 0 && (
                                                    <span className="inline-flex items-center gap-1 mt-1 text-xs bg-gray-100 rounded px-1.5 py-0.5 text-gray-600">
                                                        ✅ {item.emoticon_count}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Right: detail / empty state */}
            <div className="flex-1 flex items-center justify-center bg-white">
                {selected ? (
                    <div className="p-8 max-w-md text-center text-gray-500 text-sm">
                        <p className="font-semibold text-gray-700 mb-1">{selected.sender_name}</p>
                        <p>{selected.content}</p>
                    </div>
                ) : (
                    <p className="text-gray-400 text-sm">Select a notification to view the details.</p>
                )}
            </div>
        </div>
    );
}
