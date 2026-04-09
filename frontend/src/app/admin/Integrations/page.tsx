'use client';

import { ExternalLink, Search } from 'lucide-react';
import { useState } from 'react';

const apps = [
  { name: 'Google Drive', desc: 'Share files and get notifications from Google Drive.', category: 'File management', installed: true },
  { name: 'GitHub', desc: 'Get updates on your code and collaborate on pull requests.', category: 'Developer tools', installed: true },
  { name: 'Zoom', desc: 'Start and join Zoom meetings directly from Slack.', category: 'Video conferencing', installed: false },
  { name: 'Jira', desc: 'Create, track, and manage Jira issues from Slack.', category: 'Project management', installed: false },
  { name: 'Trello', desc: 'Manage Trello boards and cards without leaving Slack.', category: 'Project management', installed: false },
  { name: 'Notion', desc: 'Share Notion pages and get notified of updates.', category: 'Productivity', installed: false },
];

export default function IntegrationsPage() {
  const [search, setSearch] = useState('');
  const filtered = apps.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="px-8 py-8">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
        <a href="#" className="flex items-center gap-1 text-sm text-green-700 hover:underline">
          Browse App Directory <ExternalLink size={12} />
        </a>
      </div>
      <p className="text-sm text-gray-500 mb-6">Manage apps and integrations for your workspace.</p>

      <div className="relative mb-6 max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search apps..."
          className="pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm w-full focus:outline-none focus:ring-1 focus:ring-green-600"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 max-w-2xl">
        {filtered.map((app) => (
          <div key={app.name} className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-5 py-4">
            <div>
              <p className="font-medium text-gray-900 text-sm">{app.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">{app.desc}</p>
              <span className="text-xs text-gray-400">{app.category}</span>
            </div>
            <button className={`ml-4 px-3 py-1.5 text-xs rounded-md font-medium shrink-0 ${app.installed ? 'border border-gray-300 text-gray-600 hover:bg-gray-50' : 'bg-green-700 text-white hover:bg-green-800'}`}>
              {app.installed ? 'Manage' : 'Add'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
