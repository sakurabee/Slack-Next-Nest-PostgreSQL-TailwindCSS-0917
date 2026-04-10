'use client';

import { useState } from 'react';
import { Settings } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { AdminTabShell, GrayButton } from '@/components/ui/Admin/Element/AdminUI';
import { PermissionsSettingsTab }      from '@/components/ui/Admin/Element/PermissionsSettingsTab';
import { PermissionsPermissionsTab }   from '@/components/ui/Admin/Element/PermissionsPermissionsTab';
import { PermissionsAuthenticationTab } from '@/components/ui/Admin/Element/PermissionsAuthenticationTab';
import { PermissionsAttachmentsTab }   from '@/components/ui/Admin/Element/PermissionsAttachmentsTab';
import { PERMISSIONS_TABS }            from '@/components/ui/Admin/Element/permissions.constants';
import type { PermissionsTab }         from '@/components/ui/Admin/Element/permissions.types';

const TAB_CONTENT: Record<PermissionsTab, React.ReactNode> = {
  settings:       <PermissionsSettingsTab />,
  permissions:    <PermissionsPermissionsTab />,
  authentication: <PermissionsAuthenticationTab />,
  attachments:    <PermissionsAttachmentsTab />,
};

export default function SettingsPermissionsPage() {
  const [tab, setTab] = useState<PermissionsTab>('settings');
  const { user } = useAuth();
  const workspaceName = user?.display_name || user?.name || 'your workspace';

  return (
    <div className="px-8 py-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <Settings size={20} className="text-blue-500" />
          <h1 className="text-xl font-bold text-gray-900">Settings &amp; Permissions</h1>
        </div>
        <GrayButton>Import/Export Data ▾</GrayButton>
      </div>
      <p className="text-sm text-gray-500 mb-5">
        Adjust workspace-wide settings and preferences here for{' '}
        <span className="font-medium text-gray-800">{workspaceName}</span>. You can also{' '}
        <a href="/admin/People" className="text-blue-600 hover:underline">manage members and roles</a>.
      </p>

      <AdminTabShell
        tabs={PERMISSIONS_TABS}
        active={tab}
        onChange={(v) => setTab(v as PermissionsTab)}
        contentPadding="p-0"
      >
        {TAB_CONTENT[tab]}
      </AdminTabShell>
    </div>
  );
}
