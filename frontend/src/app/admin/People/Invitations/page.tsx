'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

const TABS = ['Pending', 'Accepted', 'Invite Links'];

export default function InvitationsPage() {
  const [tab, setTab] = useState('Pending');
  const [search, setSearch] = useState('');

  return (
    <div className="px-8 py-8">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold text-gray-900">Invitations</h1>
        <button className="px-4 py-2 bg-green-700 text-white text-sm rounded-md font-medium hover:bg-green-800">
          Invite People
        </button>
      </div>
      <p className="text-sm text-gray-500 mb-1">
        Invite others to join your workspace. You can also allow members to sign up using your company's email domain.{' '}
        <a href="#" className="text-green-700 hover:underline">Setup your email domain.</a>
      </p>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 mt-4 mb-4">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              tab === t ? 'border-green-700 text-green-700' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`Search ${tab.toLowerCase()} invitations by email`}
          className="pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm w-full max-w-lg focus:outline-none focus:ring-1 focus:ring-green-600"
        />
      </div>

      {/* Empty state */}
      <div className="flex items-center justify-center py-20 text-sm text-gray-400">
        There are currently no {tab.toLowerCase()} invitations.
      </div>
    </div>
  );
}
