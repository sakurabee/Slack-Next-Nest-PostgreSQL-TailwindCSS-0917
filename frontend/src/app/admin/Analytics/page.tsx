'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { AdminHeader } from '@/components/Layout/admin/adminHeader';
import { TABS } from './components/data';
import OverviewTab from './components/OverviewTab';
import ChannelsTab from './components/ChannelsTab';
import MembersTab from './components/MembersTab';

export default function AnalyticsPage() {
    const [tab, setTab] = useState('Overview');
    const { user } = useAuth();
    const memberName = user?.display_name || user?.name || 'User';

    return (
        <div className="flex flex-col h-full bg-white">
            <AdminHeader
                title="Analytics"
                description="View stats for your workspace, including activity, files, and integrations."
                buttonShow={false}
            />

            <div className="px-8 border-b border-gray-200 flex gap-1">
                {TABS.map(t => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${tab === t
                            ? 'border-gray-900 text-gray-900'
                            : 'border-transparent text-[#1264a3] hover:text-blue-700'
                            }`}
                    >
                        {t}
                    </button>
                ))}
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
                {tab === 'Overview' && <OverviewTab />}
                {tab === 'Channels' && <ChannelsTab />}
                {tab === 'Members' && <MembersTab memberName={memberName} />}
            </div>
        </div>
    );
}
