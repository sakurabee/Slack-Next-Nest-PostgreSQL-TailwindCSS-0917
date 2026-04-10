'use client';

import { useState } from 'react';
import { Info } from 'lucide-react';
import { AdminTabShell } from '@/components/ui/Admin/Element/AdminUI';
import { AboutOverviewTab }   from '@/components/ui/Admin/Element/AboutOverviewTab';
import { AboutAdminsTab }     from '@/components/ui/Admin/Element/AboutAdminsTab';
import { AboutRetentionTab }  from '@/components/ui/Admin/Element/AboutRetentionTab';
import { ABOUT_TABS }         from '@/components/ui/Admin/Element/about.constants';
import type { AboutTab }      from '@/components/ui/Admin/Element/about.types';

const TAB_CONTENT: Record<AboutTab, React.ReactNode> = {
  overview:  <AboutOverviewTab />,
  admins:    <AboutAdminsTab />,
  retention: <AboutRetentionTab />,
};

export default function AboutWorkspacePage() {
  const [tab, setTab] = useState<AboutTab>('overview');

  return (
    <div className="px-8 py-6 max-w-3xl">
      <div className="flex items-center gap-2 mb-4">
        <Info size={20} className="text-gray-500" />
        <h1 className="text-2xl font-bold text-gray-900">About This Workspace</h1>
      </div>

      <AdminTabShell tabs={ABOUT_TABS} active={tab} onChange={(v) => setTab(v as AboutTab)}>
        {TAB_CONTENT[tab]}
      </AdminTabShell>
    </div>
  );
}
