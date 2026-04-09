'use client';

import { useState } from 'react';

const roles = [
  { name: 'Workspace Owner', desc: 'Full control over the workspace, billing, and all settings.', count: 1 },
  { name: 'Workspace Admin', desc: 'Can manage members, channels, and most workspace settings.', count: 0 },
  { name: 'Member', desc: 'Standard access to channels and messaging.', count: 1 },
  { name: 'Guest', desc: 'Limited access to specific channels only.', count: 0 },
];

const permissions = [
  { label: 'Invite members', owner: true, admin: true, member: false },
  { label: 'Create public channels', owner: true, admin: true, member: true },
  { label: 'Create private channels', owner: true, admin: true, member: true },
  { label: 'Delete messages', owner: true, admin: true, member: false },
  { label: 'Manage apps', owner: true, admin: true, member: false },
  { label: 'Export data', owner: true, admin: false, member: false },
];

export default function RolePermissionsPage() {
  const [tab, setTab] = useState<'roles' | 'permissions'>('roles');

  return (
    <div className="px-8 py-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Roles & permissions</h1>

      <div className="flex gap-1 border-b border-gray-200 mb-6">
        {(['roles', 'permissions'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 capitalize transition-colors ${
              tab === t ? 'border-green-700 text-green-700' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'roles' && (
        <div className="space-y-3">
          {roles.map((r) => (
            <div key={r.name} className="bg-white border border-gray-200 rounded-lg px-5 py-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 text-sm">{r.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{r.desc}</p>
              </div>
              <span className="text-sm text-gray-500 shrink-0 ml-4">{r.count} member{r.count !== 1 ? 's' : ''}</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'permissions' && (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Permission</th>
                <th className="text-center px-4 py-3 font-medium text-gray-600">Owner</th>
                <th className="text-center px-4 py-3 font-medium text-gray-600">Admin</th>
                <th className="text-center px-4 py-3 font-medium text-gray-600">Member</th>
              </tr>
            </thead>
            <tbody>
              {permissions.map((p) => (
                <tr key={p.label} className="border-b border-gray-100">
                  <td className="px-4 py-3 text-gray-700">{p.label}</td>
                  {(['owner', 'admin', 'member'] as const).map((role) => (
                    <td key={role} className="px-4 py-3 text-center">
                      <span className={`inline-block w-4 h-4 rounded-full ${p[role] ? 'bg-green-500' : 'bg-gray-200'}`} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
