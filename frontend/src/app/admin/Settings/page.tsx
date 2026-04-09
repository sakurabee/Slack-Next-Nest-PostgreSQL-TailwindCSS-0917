'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Settings } from 'lucide-react';
import SettingItem from './Perimissions/settingItem';
import { settingsRows, permissionsRows, AuthenticationRow , Attachments } from './Perimissions/PermissionRow';
import { InfoBanner } from '../../../components/ui/Admin/Element/InfoBanner';
import AttachmentsTab from './Perimissions/AttachmentsTab';

const TABS = ['Settings', 'Permissions', 'Authentication', 'Attachments'];

export default function SettingsPermissionsPage() {
  const [tab, setTab] = useState('Settings');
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
        <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 text-sm rounded text-gray-700 hover:bg-gray-50">
          Import/Export Data ▾
        </button>
      </div>
      <p className="text-sm text-gray-500 mb-5">
        Adjust workspace-wide settings and preferences here for{' '}
        <span className="font-medium text-gray-800">{workspaceName}</span>. You can also{' '}
        <a href="/admin/People" className="text-blue-600 hover:underline">manage members and roles</a>.
      </p>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-0">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
              tab === t
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-blue-600 hover:text-blue-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Settings rows */}
      {tab === 'Settings' && (
        <div className="border border-gray-200 rounded-b-lg bg-white divide-y divide-gray-200">
          {settingsRows.map((row) => (
            <SettingItem key={row.id} item={row} />
          ))}
        </div>
      )}

      {tab === 'Permissions' && (
        <div className="border border-gray-200 rounded-b-lg bg-white divide-y divide-gray-200">
          {permissionsRows.map((row) => (
            <SettingItem key={row.id} item={row} />
          ))}
        </div>
      )}
      {tab === 'Authentication' && (
        <div className="border border-gray-200 rounded-b-lg bg-white divide-y divide-gray-200">
          {AuthenticationRow.map((row) => (
            <InfoBanner id={row.id} text = {row.text}linkText = {row.linkText}linkHref = {row.linkHref} />
          ))}
        </div>
      )}
      {tab === 'Attachments' && (
        <div className="border border-gray-200 rounded-b-lg bg-white divide-y divide-gray-200">
          <AttachmentsTab data = {Attachments}/>
        </div>
      )}
    </div>
  );
}
