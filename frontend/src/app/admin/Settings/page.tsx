'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { AdminHeader } from '@/components/Layout/admin/adminHeader';
import { AdminTabShell, GrayButton } from '@/components/ui/Admin/Element/AdminUI';
import { PermissionsSettingsTab } from '@/components/ui/Admin/Element/PermissionsSettingsTab';
import { PermissionsPermissionsTab } from '@/components/ui/Admin/Element/PermissionsPermissionsTab';
import { PermissionsAuthenticationTab } from '@/components/ui/Admin/Element/PermissionsAuthenticationTab';
import { PermissionsAttachmentsTab } from '@/components/ui/Admin/Element/PermissionsAttachmentsTab';
import { PERMISSIONS_TABS } from '@/temp/permissions.constants';
import type { PermissionsTab } from '@/types/permissions.types';

const TAB_CONTENT: Record<PermissionsTab, React.ReactNode> = {
  settings: <PermissionsSettingsTab />,
  permissions: <PermissionsPermissionsTab />,
  authentication: <PermissionsAuthenticationTab />,
  attachments: <PermissionsAttachmentsTab />,
};

export default function SettingsPermissionsPage() {
  const [tab, setTab] = useState<PermissionsTab>('settings');
  const { user } = useAuth();
  const workspaceName = user?.display_name || user?.name || 'your workspace';

  return (
    <div className="flex flex-col h-full bg-white max-w-4xl  mx-auto w-full">
      <AdminHeader
        title="Settings & Permissions"
        description={`Adjust workspace-wide settings and preferences for ${workspaceName}.`}
        linkText="Manage members and roles"
        onLinkClick={() => window.location.href = '/admin/People'}
        buttonShow={false}
        secondaryActions={<GrayButton>Import/Export Data ▾</GrayButton>}
      />
      <div className="px-8 py-6 max-w-4xl mx-auto w-full">
        <AdminTabShell
          tabs={PERMISSIONS_TABS}
          active={tab}
          onChange={(v) => setTab(v as PermissionsTab)}
          contentPadding="p-0"
        >
          {TAB_CONTENT[tab]}
        </AdminTabShell>
      </div>
    </div>
  );
}
