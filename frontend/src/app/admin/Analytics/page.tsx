'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { AdminHeader } from '@/components/Layout/admin/AdminHeader';
import { TABS } from './components/data';
import OverviewTab from './components/OverviewTab';
import ChannelsTab from './components/ChannelsTab';
import MembersTab from './components/MembersTab';
import { AdminTabShell } from '@/components/ui/Admin/Element/AdminUI';
import type { AnalyticsTab } from '@/types/permissions.types';
import { analytics_tab } from '@/temp/analytics';
import { LuGauge } from 'react-icons/lu';

const AnalyticsContent: Record<AnalyticsTab, React.ReactNode> = {
    overview: <OverviewTab />,
    channels: <ChannelsTab />,
    members: <MembersTab />,
};

export default function AnalyticsPage() {
    const { user } = useAuth();
    // const      memberName = user?.display_name || user?.name || 'User';
    const [tabview,setTabview] = useState<AnalyticsTab>('overview')

    return (
        <div className="flex flex-col w-full h-screen  py-8 bg-white px-10">
            <div className="  pb-0 flex items-center gap-2 mb-5">
                <LuGauge size={26} className="text-green-600" />
                <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
            </div>
            <AdminTabShell
                tabs={analytics_tab}
                active={tabview}
                onChange={(v) => setTabview(v as AnalyticsTab)}
                contentPadding="p-0"
            >
                {AnalyticsContent[tabview]}
            </AdminTabShell>
        </div>
    );
}
