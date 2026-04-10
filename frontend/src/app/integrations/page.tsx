'use client';

import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { resolveMediaUrl } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { NAV_LINKS, SIDEBAR_ITEMS } from './components/data';
import InstalledAppsView from './components/InstalledAppsView';
import WorkflowStepsView from './components/WorkflowStepsView';
import WorkflowsView from './components/WorkflowsView';
import RecommendedAppsView from './components/RecommendedAppsView';

function renderContent(activeSidebar: string, displayName: string) {
    switch (activeSidebar) {
        case 'Workflow steps, triggers, & integrations': return <WorkflowStepsView />;
        case 'Workflows': return <WorkflowsView />;
        case 'Recommended Apps': return <RecommendedAppsView displayName={displayName} />;
        default: return <InstalledAppsView />;
    }
}

export default function IntegrationsPage() {
    const [activeNav, setActiveNav] = useState('Manage');
    const [activeSidebar, setActiveSidebar] = useState('Installed Apps');
    const { user } = useAuth();
    const displayName = user?.display_name || user?.name || 'User';
    const avatarUrl = resolveMediaUrl(user?.avatar);

    return (
        <div className="flex flex-col h-screen bg-white">
            <header className="flex fixed shadow-md justify-between items-center w-full h-[60px] pl-5 pr-3 border-gray-200 gap-4 shrink-0">
                <Link href="/admin" className="flex items-center gap-1.5 mr-2">
                    <Image alt="slack" src="/slack-logo-black.png" width={100} height={15} />
                </Link>
                <div className="flex">
                    <div className="relative mr-8 flex-1 h-[36px] w-[360px] mx-auto">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" />
                        <input placeholder="Search Slack Marketplace"
                            className="w-full pl-9 pr-3 py-1.5 border border-gray-500 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-400" />
                    </div>
                    <nav className="flex items-center gap-3 ml-2">
                        {NAV_LINKS.map(n => (
                            <button key={n} onClick={() => setActiveNav(n)}
                                className={`text-sm font-bold transition-colors ${activeNav === n ? 'text-gray-900' : 'text-gray-500 hover:text-gray-800'}`}>
                                {n}
                            </button>
                        ))}
                    </nav>
                    <div className="flex items-center w-[197px] px-2 justify-between h-[36px] border rounded-xl ml-4 cursor-pointer">
                        <div className="w-[96.73px] h-[20px] gap-2 flex items-center">
                            {avatarUrl
                                ? <img src={avatarUrl} alt={displayName} className="w-5 h-5 rounded object-cover" />
                                : <div className="w-7 h-7 rounded-[5px] bg-green-600 flex items-center justify-center text-white text-xs font-bold">{displayName[0]?.toUpperCase()}</div>
                            }
                            <span className="text-lg font-bold text-gray-800">{displayName}</span>
                        </div>
                        <ChevronDown size={14} className="text-gray-500" />
                    </div>
                </div>
            </header>

            <div className="flex flex-1 pt-25 pl-10 overflow-hidden">
                <aside className="w-[225px] mr-10 border-gray-200 shrink-0 overflow-y-auto">
                    <p className="px-2 text-[18px] font-bold text-gray-700 tracking-wide">Manage</p>
                    {SIDEBAR_ITEMS.map(label => (
                        <button key={label} onClick={() => setActiveSidebar(label)}
                            className={`w-full text-left px-2 rounded-[5px] py-1.5 text-sm transition-colors ${activeSidebar === label ? 'bg-[#1264A3] text-white font-medium' : 'text-gray-700 hover:bg-gray-100'}`}>
                            {label}
                        </button>
                    ))}
                </aside>

                <main className="flex-1 overflow-y-auto px-8 py-6">
                    {renderContent(activeSidebar, displayName)}
                </main>
            </div>
        </div>
    );
}
