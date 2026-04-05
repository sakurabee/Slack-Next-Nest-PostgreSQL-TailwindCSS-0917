'use client';

import { useState, useEffect } from 'react';
import { useChannel } from '@/hooks/useChannel';
import { useRouter } from 'next/navigation';
import { resolveMediaUrl } from '@/lib/utils';
import { chatPath } from '@/lib/channelSlug';
import { api } from '@/services/api';
import { usePanel } from '@/providers/panelProvider';

type WorkspaceFile = {
    id: number;
    message_id: number;
    channel_id: number;
    channel_name: string;
    is_dm: boolean;
    url: string;
    name: string;
    mime_type: string;
    creator_name: string;
    creator_avatar: string | null;
    created_at: string;
};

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

type FilterTab = 'all' | 'created' | 'shared';
type NavSection = 'all' | 'canvases' | 'lists' | 'recent' | 'starred';

export default function FilesPanel() {
    const [files, setFiles] = useState<WorkspaceFile[]>([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [filterTab, setFilterTab] = useState<FilterTab>('all');
    const [navSection, setNavSection] = useState<NavSection>('all');

    const { currentWorkspaceId, setCurrentChannel } = useChannel();
    const router = useRouter();
    const { closeSidebarPanel } = usePanel();

    useEffect(() => {
        const wsId = currentWorkspaceId ?? (typeof window !== 'undefined' ? Number(localStorage.getItem('currentWorkspaceId')) || null : null);
        if (!wsId) return;
        setLoading(true);
        api.get<{ ok: boolean; files: WorkspaceFile[] }>(`/messages/workspace-files?workspace_id=${wsId}`)
            .then((res) => { if (res?.ok) setFiles(res.files ?? []); })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [currentWorkspaceId]);

    const handleOpen = (file: WorkspaceFile) => {
        setCurrentChannel(file.channel_id);
        closeSidebarPanel();
        router.push(`${chatPath(file.channel_id, file.is_dm)}?messageId=${file.message_id}`);
    };

    const filtered = files.filter((f) => {
        if (search && !f.name.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
    });

    const navItems: { key: NavSection; label: string; icon: string }[] = [
        { key: 'all', label: 'All files', icon: '📄' },
        { key: 'canvases', label: 'Canvases', icon: '🖼️' },
        { key: 'lists', label: 'Lists', icon: '📋' },
    ];

    return (
        <div className="flex h-full">
            {/* Left nav */}
            <div className="w-[220px] shrink-0 bg-[#3b0f3c] flex flex-col h-full border-r border-[#4a1a4b]">
                <div className="px-4 pt-4 pb-2 flex items-center justify-between">
                    <h2 className="text-white font-bold text-lg">Files</h2>
                    <button className="text-gray-300 hover:text-white text-xl leading-none">+</button>
                </div>

                <nav className="flex-1 px-2 py-2 space-y-0.5">
                    {navItems.map((item) => (
                        <button
                            key={item.key}
                            onClick={() => setNavSection(item.key)}
                            className={`w-full flex items-center gap-2 px-3 py-1.5 rounded text-sm text-left transition ${navSection === item.key ? 'bg-[#5e345f] text-white' : 'text-gray-300 hover:bg-[#4a1a4b] hover:text-white'}`}
                        >
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}

                    <div className="pt-3 pb-1 px-3">
                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Recently viewed</p>
                    </div>
                    {files.slice(0, 3).map((f) => (
                        <button
                            key={f.id}
                            onClick={() => handleOpen(f)}
                            className="w-full flex items-center gap-2 px-3 py-1.5 rounded text-sm text-left text-gray-300 hover:bg-[#4a1a4b] hover:text-white transition truncate"
                        >
                            <span className="shrink-0">📄</span>
                            <span className="truncate">{f.name}</span>
                        </button>
                    ))}

                    <div className="pt-3 pb-1 px-3">
                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Starred</p>
                    </div>
                    <p className="px-3 text-xs text-gray-500">
                        Click the ★ star on any canvas or list to add it here for later.
                    </p>
                </nav>
            </div>

            {/* Right: file list */}
            <div className="flex-1 flex flex-col bg-white min-w-0">
                {/* Header */}
                <div className="px-6 pt-5 pb-3 border-b border-gray-200">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-gray-900 font-bold text-base">All files</h3>
                        <button className="bg-[#007a5a] hover:bg-[#006a4e] text-white text-sm font-medium px-3 py-1.5 rounded transition">
                            + New
                        </button>
                    </div>
                    {/* Search */}
                    <div className="flex items-center bg-gray-100 rounded px-3 py-1.5 gap-2 mb-3">
                        <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search files"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
                        />
                    </div>
                    {/* Filter tabs */}
                    <div className="flex items-center gap-2">
                        {(['all', 'created', 'shared'] as FilterTab[]).map((t) => (
                            <button
                                key={t}
                                onClick={() => setFilterTab(t)}
                                className={`px-3 py-1 rounded text-sm font-medium transition ${filterTab === t ? 'bg-gray-200 text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                {t === 'all' ? 'All' : t === 'created' ? 'Created by you' : 'Shared with you'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* File list */}
                <div className="flex-1 overflow-y-auto px-4 py-2">
                    {loading ? (
                        <div className="flex items-center justify-center h-32 text-gray-400 text-sm">Loading…</div>
                    ) : filtered.length === 0 ? (
                        <div className="flex items-center justify-center h-32 text-gray-400 text-sm">No files found.</div>
                    ) : (
                        filtered.map((file) => {
                            const ext = file.name.includes('.') ? file.name.split('.').pop()?.toUpperCase() ?? 'FILE' : 'FILE';
                            const isImage = file.mime_type?.startsWith('image/');
                            const fileUrl = resolveMediaUrl(file.url);
                            const contextLabel = file.is_dm ? 'Direct message' : `# ${file.channel_name}`;

                            return (
                                <div
                                    key={file.id}
                                    className="flex items-center gap-3 px-3 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer rounded"
                                    onClick={() => handleOpen(file)}
                                >
                                    {isImage && fileUrl ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={fileUrl} alt={file.name} className="w-10 h-10 rounded object-cover shrink-0 border border-gray-200" />
                                    ) : (
                                        <div className="w-10 h-10 rounded bg-[#e8e8e8] flex items-center justify-center text-[10px] font-bold text-gray-500 shrink-0">
                                            {ext}
                                        </div>
                                    )}
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                                        <div className="flex items-center gap-1 text-xs text-gray-500">
                                            <span className="truncate">{file.creator_name}</span>
                                            <span>·</span>
                                            <span className="text-[#611f69] font-medium truncate">{contextLabel}</span>
                                            <span>·</span>
                                            <span className="shrink-0">{formatTime(file.created_at)}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                        <button className="text-gray-300 hover:text-yellow-400 transition" onClick={(e) => e.stopPropagation()}>★</button>
                                        <button className="text-gray-300 hover:text-gray-600 transition" onClick={(e) => e.stopPropagation()}>⋯</button>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}
