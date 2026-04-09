'use client';

import { useAuth } from '@/hooks/useAuth';

export default function AboutWorkspacePage() {
  const { user } = useAuth();
  const name = user?.display_name || user?.name || 'Workspace';

  const rows = [
    { label: 'Workspace name', value: name },
    { label: 'Workspace URL', value: `slack.com/workspace/${name.toLowerCase().replace(/\s+/g, '-')}` },
    { label: 'Workspace ID', value: 'T0XXXXXXX' },
    { label: 'Plan', value: 'Pro (Free trial)' },
    { label: 'Created', value: 'January 1, 2024' },
  ];

  return (
    <div className="px-8 py-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">About this workspace</h1>

      <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center px-5 py-4 gap-4">
            <p className="w-44 text-sm font-medium text-gray-600 shrink-0">{row.label}</p>
            <p className="text-sm text-gray-900">{row.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
