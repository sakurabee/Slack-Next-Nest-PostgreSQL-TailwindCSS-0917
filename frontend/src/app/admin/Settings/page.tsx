'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Settings } from 'lucide-react';
import SettingItem from './Perimissions/Permission';
import { SettingItemType } from './Perimissions/types';

const TABS = ['Settings', 'Permissions', 'Authentication', 'Attachments', 'Access Logs'];
const settingsRows: SettingItemType[] = [
  {
    id: 'email-domain',
    title: 'Allow people with approved email domains to join this workspace',
    desc: 'Along with email invitations, people can also securely join your workspace if their email address matches an approved domain. People with approved domains will generate a link when they sign into Slack, that will confirm their email address and allow them to join your workspace.',
    type: 'checkbox',
    options: [{ label: 'Let people with approved email addresses join this workspace', value: true }],
  },
  {
    id: 'language',
    title: 'Workspace Language',
    desc: 'Set the language...',
    type: 'radio',
    options: [
      { label: 'English (US)', value: 'en' },
      { label: 'Spanish', value: 'es' },
    ],
  },
  {
    id: 'workspace-name',
    title: 'Workspace Name & URL',
    desc: 'Change the name...',
    type: 'input',
    placeholder: 'Enter workspace name...',
  },
];
export default function SettingsPermissionsPage() {
  const [tab, setTab] = useState('Settings');
  const { user } = useAuth();
  const workspaceName = user?.display_name || user?.name || 'your workspace';

  return (
    <div className="px-8 py-6 max-w-4xl">
      {/* Trial banner */}
      <div className="flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 mb-6 text-sm text-gray-700">
        <span className="mt-0.5 text-gray-400">⏱</span>
        <div>
          <span className="font-medium">Your workspace is on a free trial of Slack Pro through April 26th.</span>
          <br />
          If you choose not to upgrade, your team will revert back to a free plan with limited features once your trial ends.
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <Settings size={22} className="text-blue-500" />
          <h1 className="text-2xl font-bold text-gray-900">Settings & Permissions</h1>
        </div>
        <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
          Import/Export Data ▾
        </button>
      </div>
      <p className="text-sm text-gray-500 mb-5">
        Adjust workspace-wide settings and preferences here for{' '}
        <span className="font-medium text-gray-800">${workspaceName}</span>. You can also{' '}
        <a href="/admin/People" className="text-blue-600 hover:underline">manage members and roles</a>.
      </p>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 mb-6">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === t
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
        <div className="space-y-0 border border-gray-200 rounded-lg bg-white divide-y divide-gray-100">
          {settingsRows.map((row) => (
            <SettingItem key={row.id} item={row} />
          ))}
        </div>
      )}

      {tab !== 'Settings' && (
        <div className="flex items-center justify-center h-48 text-sm text-gray-400">
          {tab} settings coming soon.
        </div>
      )}
    </div>
  );
}