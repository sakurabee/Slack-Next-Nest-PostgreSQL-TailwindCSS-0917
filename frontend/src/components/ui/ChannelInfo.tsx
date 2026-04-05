'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { api } from '@/services/api';
import { useAuth } from '@/hooks/useAuth';
import { useChannel } from '@/hooks/useChannel';
import { resolveMediaUrl } from '@/lib/utils';
import { useSocket } from '@/providers/socketProvider';

type Tab = 'About' | 'Members' | 'Tabs' | 'Integrations' | 'Settings';

interface Member {
    id: number;
    name: string;
    display_name?: string | null;
    avatar?: string | null;
    status?: string;
    email?: string;
}

interface ChannelInfoProps {
    onClose: () => void;
    channelName?: string;
    managedBy?: string;
    createdBy?: string;
    createdDate?: string;
    membersCount?: number;
    channelId?: string;
    channelNumericId?: number;
    creatorId?: number;
    creatorName?: string;
    createdAt?: string;
}

const statusDot: Record<string, string> = {
    online: 'bg-emerald-500',
    away: 'bg-amber-400',
    busy: 'bg-red-500',
    offline: 'bg-gray-400',
};

const ChannelInfo: React.FC<ChannelInfoProps> = ({
    onClose,
    channelName = '#general',
    managedBy = 'Midas',
    createdBy = 'Midas',
    createdDate = 'March 18, 2026',
    channelId = 'C0ALXM15XL7',
    channelNumericId,
    creatorId,
    creatorName,
    createdAt,
}) => {
    const [activeTab, setActiveTab] = useState<Tab>('About');
    const { user } = useAuth();
    const { refreshChannels, peers, workspaceCreatorId } = useChannel();
    const { socket } = useSocket();

    const selfId = user?.id != null ? Number(user.id) : null;
    const isWorkspaceAdmin = selfId != null && workspaceCreatorId != null && selfId === workspaceCreatorId;
    const isChannelCreator = selfId != null && creatorId != null && selfId === creatorId;
    const isManager = isChannelCreator || isWorkspaceAdmin;

    // Resolve display values — prefer live props, fall back to defaults
    const resolvedCreatorName = creatorName ?? createdBy;
    const resolvedCreatedDate = createdAt
        ? new Date(createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        : createdDate;

    // Members tab state
    const [members, setMembers] = useState<Member[]>([]);
    const [membersLoading, setMembersLoading] = useState(false);
    const [memberSearch, setMemberSearch] = useState('');
    const [showAddPeople, setShowAddPeople] = useState(false);
    const [addQuery, setAddQuery] = useState('');
    const [addLoading, setAddLoading] = useState(false);
    const [removeLoadingId, setRemoveLoadingId] = useState<number | null>(null);

    // Settings tab state
    const [newName, setNewName] = useState('');
    const [renameLoading, setRenameLoading] = useState(false);
    const [renameError, setRenameError] = useState('');
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [clearLoading, setClearLoading] = useState(false);
    const [settingsMsg, setSettingsMsg] = useState('');

    const fetchMembers = useCallback(async () => {
        if (!channelNumericId) return;
        setMembersLoading(true);
        try {
            const res = await api.get(`/channel/${channelNumericId}/members`) as any;
            if (res?.ok) setMembers(res.members ?? []);
        } finally {
            setMembersLoading(false);
        }
    }, [channelNumericId]);

    useEffect(() => {
        if (activeTab === 'Members') fetchMembers();
    }, [activeTab, fetchMembers]);

    const filteredMembers = members.filter((m) => {
        const q = memberSearch.toLowerCase();
        return (
            (m.display_name ?? m.name).toLowerCase().includes(q) ||
            (m.email ?? '').toLowerCase().includes(q)
        );
    });

    // Workspace peers not yet in channel
    const addablePeers = peers.filter(
        (p) =>
            p.id !== selfId &&
            !members.some((m) => m.id === p.id) &&
            (p.display_name ?? p.name).toLowerCase().includes(addQuery.toLowerCase()),
    );

    const handleAddMember = async (userId: number) => {
        if (!channelNumericId) return;
        setAddLoading(true);
        try {
            const res = await api.post(`/channel/${channelNumericId}/members`, { user_id: userId }) as any;
            if (res?.ok) {
                setMembers(res.members ?? []);
                setShowAddPeople(false);
                setAddQuery('');
                await refreshChannels();
            }
        } finally {
            setAddLoading(false);
        }
    };

    const handleRemoveMember = async (userId: number) => {
        if (!channelNumericId) return;
        setRemoveLoadingId(userId);
        try {
            const res = await api.delete(`/channel/${channelNumericId}/members/${userId}`) as any;
            if (res?.ok) {
                setMembers(res.members ?? []);
                // Refresh channel list so the header member count updates immediately
                await refreshChannels();
            }
        } finally {
            setRemoveLoadingId(null);
        }
    };

    const handleRename = async () => {
        if (!channelNumericId || !newName.trim()) return;
        setRenameLoading(true);
        setRenameError('');
        setSettingsMsg('');
        try {
            const res = await api.post(`/channel/${channelNumericId}/rename`, { name: newName }) as any;
            if (res?.ok) {
                setSettingsMsg(`Channel renamed to #${res.channel.name}`);
                setNewName('');
                await refreshChannels();
            } else {
                setRenameError(res?.error ?? 'Failed to rename');
            }
        } catch (e: any) {
            const msg =
                e?.response?.data?.message ??
                e?.response?.data?.error ??
                e?.message ??
                'Failed to rename';
            setRenameError(Array.isArray(msg) ? msg.join(', ') : msg);
        } finally {
            setRenameLoading(false);
        }
    };

    const handleDeleteChannel = async () => {
        if (!channelNumericId) return;
        setDeleteLoading(true);
        try {
            await api.delete(`/channel/${channelNumericId}`);
            await refreshChannels();
            onClose();
        } finally {
            setDeleteLoading(false);
        }
    };

    const handleClearMessages = async () => {
        if (!channelNumericId) return;
        setClearLoading(true);
        try {
            const res = await api.delete(`/messages/channel/${channelNumericId}`) as any;
            if (res?.ok) {
                setSettingsMsg('All messages deleted.');
                // Trigger socket broadcast so the chat view clears immediately for all clients
                socket?.emit('MESSAGE_GET', { channel_id: channelNumericId });
            }
        } finally {
            setClearLoading(false);
        }
    };

    return (
        <div className="relative max-w-145 min-h-[87vh] bg-white shadow-lg font-sans">
            {/* Header */}
            <h2 className="text-[22px] text-[#1D1C1D] font-bold pr-19 pt-5 pl-7">{channelName}</h2>
            <button
                onClick={onClose}
                className="absolute right-5 top-7 text-gray-600 w-6 h-6 text-[18px] font-bold cursor-pointer hover:bg-gray-200 transition"
            >
                ✕
            </button>
            {/* buttons list */}
            <div className='flex gap-2 pt-3 pb-2 pl-7'>
                <div className='flex items-center gap-1 border border-gray-500 px-2 h-7 rounded-sm'>
                    <img src="/images/channelInfo/star.svg" alt="" className='w-3.75 h-3.75 text-gray-500' />
                    <img src="/images/channelInfo/downdirection.svg" alt="" className='w-3.75 h-3.75 text-gray-500' />
                </div>
                <div className='flex items-center gap-1 border border-gray-500 px-2 h-7 rounded-sm text-[13px] cursor-pointer font-bold text-gray-700'>
                    <img src="/images/channelInfo/ring.svg" alt="" className='w-3.75 h-3.75 text-gray-500' />All new posts
                    <img src="/images/channelInfo/downdirection.svg" alt="" className='w-3.75 h-3.75 text-gray-500' />
                </div>
                <div className='flex items-center gap-1 border border-gray-500 px-3 h-7 rounded-sm text-[13px] cursor-pointer font-bold text-gray-700'>
                    <img src="/images/channelInfo/resiba.svg" alt="" className='w-3.75 h-3.75 text-gray-500' />Huddle
                </div>
            </div>
            {/* Tabs */}
            <div className="pl-5">
                {(['About', 'Members', 'Tabs', 'Integrations', 'Settings'] as Tab[]).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`py-2 mr-5 ml-2 cursor-pointer hover:border-b-2 hover:border-blue-200 text-sm font-medium text-center ${activeTab === tab ? 'border-b-2 border-blue-600' : 'text-gray-600'}`}
                    >
                        {tab}{tab === 'Members' ? ` ${members.length || ''}` : ''}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className='py-4 px-7 bg-gray-100'>
                {activeTab === 'About' && (
                    <div>
                        <div className="rounded-xl border-gray-300 border bg-white">
                            <div className='relative space-y-4 text-gray-700 py-3 border-b border-gray-300 px-5'>
                                <strong>Topic</strong>
                                <button className="absolute right-5 text-[15px] text-[#1264A3] font-medium hover:underline cursor-pointer">Edit</button><br />
                                <span className="text-gray-600 cursor-pointer hover:underline">Add a topic</span>
                            </div>
                            <div className='relative space-y-4 text-gray-700 py-3 border-b border-gray-300 px-5'>
                                <strong>Description</strong>
                                <button className="absolute right-5 text-[15px] text-[#1264A3] font-medium hover:underline cursor-pointer">Edit</button><br />
                                <span className="text-gray-600 cursor-pointer hover:underline">Add a description</span>
                            </div>
                            <div className='relative text-gray-700 py-3 border-b border-gray-300 px-5'>
                                <div className='flex items-center gap-1'>
                                    <strong>Managed by</strong>
                                    <img src="/images/channelInfo/true.svg" alt="" className='w-3.75 h-3.75 text-gray-500' />
                                </div>
                                <span className="text-blue-600 cursor-pointer hover:underline">{resolvedCreatorName}</span>
                            </div>
                            <div className='relative space-y-4 text-gray-700 py-3 border-b border-gray-300 px-5'>
                                <strong>Created by</strong><br />
                                <span className="text-gray-600 cursor-pointer font-medium hover:underline">{resolvedCreatorName} on {resolvedCreatedDate}</span>
                            </div>
                            <div className='relative space-y-4 text-gray-700 py-4 border-gray-300 px-5'>
                                <button className="text-red-600 font-medium hover:underline">Leave channel</button>
                            </div>
                        </div>
                        <div className="rounded-xl mt-4 border-gray-300 border bg-white">
                            <div className='relative space-y-4 text-gray-700 py-4 border-gray-300 px-5'>
                                <strong>Files</strong><br />
                                <span className="text-gray-800">There aren't any files to see here right now. But there could be - drag and drop any file into the message pane to add it to this conversation.</span>
                            </div>
                        </div>
                        <div className="mt-2 pt-5 pb-28 px-7 text-gray-400 text-[14px]">Channel ID: {channelId}</div>
                    </div>
                )}

                {activeTab === 'Members' && (
                    <div className="bg-white rounded-xl border border-gray-300 overflow-hidden">
                        {/* Search + Add people */}
                        <div className="px-4 pt-4 pb-2 flex flex-col gap-2">
                            <input
                                type="text"
                                placeholder="Find members"
                                value={memberSearch}
                                onChange={(e) => setMemberSearch(e.target.value)}
                                className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                            />
                            {isManager && (
                                <button
                                    onClick={() => setShowAddPeople((v) => !v)}
                                    className="flex items-center gap-2 text-sm text-[#1264A3] font-medium hover:underline w-fit"
                                >
                                    <span className="text-lg leading-none">+</span> Add people
                                </button>
                            )}
                        </div>

                        {/* Add people panel */}
                        {isManager && showAddPeople && (
                            <div className="mx-4 mb-3 border border-gray-200 rounded-lg p-3 bg-gray-50">
                                <p className="text-xs text-gray-500 mb-2">You can only add people from this workspace.</p>
                                <input
                                    type="text"
                                    placeholder="ex. Nathalie, or james@acme.com"
                                    value={addQuery}
                                    onChange={(e) => setAddQuery(e.target.value)}
                                    className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 mb-2"
                                />
                                <div className="max-h-40 overflow-y-auto">
                                    {addablePeers.length === 0 && (
                                        <p className="text-xs text-gray-400 text-center py-2">No matching workspace members</p>
                                    )}
                                    {addablePeers.map((p) => (
                                        <button
                                            key={p.id}
                                            disabled={addLoading}
                                            onClick={() => handleAddMember(p.id)}
                                            className="flex items-center gap-2 w-full px-2 py-1.5 hover:bg-gray-100 rounded text-sm text-left"
                                        >
                                            <div className="relative h-7 w-7 shrink-0">
                                                <img
                                                    src={resolveMediaUrl(p.avatar ?? undefined) ?? '/sidebar/init-avatar.png'}
                                                    alt=""
                                                    className="h-7 w-7 rounded object-cover"
                                                />
                                                <span className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-white ${statusDot[p.status ?? 'offline'] ?? 'bg-gray-400'}`} />
                                            </div>
                                            <span>{p.display_name ?? p.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Member list */}
                        <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
                            {membersLoading && (
                                <p className="text-sm text-gray-400 text-center py-6">Loading...</p>
                            )}
                            {!membersLoading && filteredMembers.length === 0 && (
                                <p className="text-sm text-gray-400 text-center py-6">No members found.</p>
                            )}
                            {!membersLoading && filteredMembers.map((m) => {
                                const displayName = m.display_name ?? m.name;
                                const isCreatorRow = m.id === creatorId;
                                return (
                                    <div key={m.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50">
                                        <div className="relative h-8 w-8 shrink-0">
                                            <img
                                                src={resolveMediaUrl(m.avatar ?? undefined) ?? '/sidebar/init-avatar.png'}
                                                alt=""
                                                className="h-8 w-8 rounded object-cover"
                                            />
                                            <span className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-white ${statusDot[m.status ?? 'offline'] ?? 'bg-gray-400'}`} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-800 truncate">
                                                {displayName}
                                                {isCreatorRow && <span className="ml-1 text-xs text-gray-400">(manager)</span>}
                                                {m.id === selfId && <span className="ml-1 text-xs text-gray-400">(you)</span>}
                                            </p>
                                            {m.email && <p className="text-xs text-gray-400 truncate">{m.email}</p>}
                                        </div>
                                        {isManager && !isCreatorRow && (
                                            <button
                                                disabled={removeLoadingId === m.id}
                                                onClick={() => handleRemoveMember(m.id)}
                                                className="text-sm cursor-pointer font-semibold text-red-500  hover:underline hover:text-red-600 shrink-0 disabled:opacity-50"
                                            >
                                                {removeLoadingId === m.id ? '...' : 'Remove'}
                                            </button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {activeTab === 'Tabs' && (
                    <div className="text-gray-700 text-sm">Additional tabs content here.</div>
                )}
                {activeTab === 'Integrations' && (
                    <div className="text-gray-700 text-sm">Integrations content here.</div>
                )}

                {activeTab === 'Settings' && (
                    <div className="space-y-4">
                        {settingsMsg && (
                            <p className="text-sm text-green-600 bg-green-50 border border-green-200 rounded px-3 py-2">{settingsMsg}</p>
                        )}

                        {isManager ? (
                            <>
                                {/* Rename */}
                                <div className="bg-white rounded-xl border border-gray-300 p-4">
                                    <p className="text-[16px] font-semibold text-gray-800 mb-2">Rename channel</p>
                                    <div className="flex justify-between">
                                        <input
                                            type="text"
                                            placeholder="New channel name"
                                            value={newName}
                                            onChange={(e) => { setNewName(e.target.value); setRenameError(''); }}
                                            className="min-w-100 border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                                        />
                                        <button
                                            disabled={renameLoading || !newName.trim()}
                                            onClick={handleRename}
                                            className="w-15 cursor-pointer py-1.5  font-bold text-blue-300 hover:underline hover:text-blue-700 "
                                        >
                                            {renameLoading ? '...' : 'Save'}
                                        </button>
                                    </div>
                                    {renameError && <p className="text-xs text-red-500 mt-1">{renameError}</p>}
                                </div>

                                {/* Clear messages */}
                                <div className=" bg-white rounded-xl border border-gray-300 p-4">
                                    <p className="text-[16px] font-semibold text-gray-800 mb-1">Delete all messages</p>
                                    <div className='flex justify-between items-center'>
                                        <p className="max-w-[55%] text-xs text-gray-500 mb-3">Permanently delete every message in this channel. This cannot be undone.</p>
                                        <button
                                            disabled={clearLoading}
                                            onClick={handleClearMessages}
                                            className="w-15 cursor-pointer h-9 font-bold text-blue-300  hover:underline hover:text-blue-700 "
                                        >
                                            {clearLoading ? '...' : 'Delete'}
                                        </button>
                                    </div>
                                </div>

                                {/* Delete channel */}
                                <div className="bg-white rounded-xl border border-gray-300 p-4">
                                    <p className="text-[16px] font-semibold text-gray-800 mb-1">Delete channel</p>
                                    <div className='flex justify-between items-center'>
                                        <p className="text-xs text-gray-500 mb-3">Permanently delete this channel and all its messages.</p>
                                        <button
                                            disabled={deleteLoading}
                                            onClick={handleDeleteChannel}
                                            className="w-15 cursor-pointer h-9 font-bold text-blue-300 hover:underline hover:text-blue-700 "
                                        >
                                            {deleteLoading ? '...' : 'Delete'}
                                        </button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="bg-white rounded-xl border border-gray-300 p-4">
                                <p className="text-sm text-gray-500">Only the channel manager can modify settings.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ChannelInfo;
