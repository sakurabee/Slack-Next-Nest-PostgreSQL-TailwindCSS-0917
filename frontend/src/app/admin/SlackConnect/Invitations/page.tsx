'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

const TABS = ['Channel invitations', 'Sent invitations', 'Open requests'];

export default function SlackConnectInvitationsPage() {
  const [tab, setTab] = useState('Channel invitations');

  return (
    <div className="px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Invitations</h1>
      <p className="text-sm text-gray-500 mb-5">
        Manage and review Slack Connect invitation requests from members of your workspace.
      </p>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 mb-4">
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

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-500">0 invitations</span>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 rounded-md text-sm text-gray-600 hover:bg-gray-50">
            <SlidersHorizontal size={13} /> Filter
          </button>
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              placeholder="Search by channel name, etc."
              className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-52 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
          </div>
        </div>
      </div>

      {/* Table header */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Channel name ↕</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Overall status</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">External organization ↕</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Your member ↕</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Channel invite</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={5}>
                {/* Empty state illustration */}
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-5 flex gap-1">
                    <div className="w-12 h-14 bg-purple-200 rounded-lg flex items-end justify-center pb-1">
                      <div className="w-8 h-2 bg-purple-400 rounded" />
                    </div>
                    <div className="w-12 h-14 bg-pink-200 rounded-lg flex items-end justify-center pb-1 mt-3">
                      <div className="w-8 h-2 bg-pink-400 rounded" />
                    </div>
                  </div>
                  <p className="font-semibold text-gray-900 mb-1">No Slack Connect invitations yet</p>
                  <p className="text-sm text-gray-500 max-w-xs">
                    When a member sends or receives a Slack Connect invitation, you'll see it here.
                  </p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
