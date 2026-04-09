'use client';

import { useState } from 'react';
import { ChevronDown, Search, Hash, Info } from 'lucide-react';
import { LuGauge } from 'react-icons/lu';
import { useAuth } from '@/hooks/useAuth';

const TABS = ['Overview', 'Channels', 'Members'];

const chartHeights = [0, 20, 35, 0, 45, 0, 0, 30, 50, 0, 40, 60, 0, 0, 25, 0, 55, 0, 0, 45, 30, 0, 50, 0, 0, 40, 0, 35];

const channels = [
  { name: 'all-ymn', created: '2026-03-25', membership: 1, messages: 1, posted: 0, viewed: 1 },
  { name: 'new-channel', created: '2026-03-28', membership: 1, messages: 1, posted: 0, viewed: 1 },
  { name: 'social', created: '2026-03-25', membership: 1, messages: 1, posted: 0, viewed: 0 },
];

export default function AnalyticsPage() {
  const [tab, setTab] = useState('Overview');
  const [channelSearch, setChannelSearch] = useState('');
  const [memberSearch, setMemberSearch] = useState('');
  const { user } = useAuth();

  const memberName = user?.display_name || user?.name || 'User';

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-8 py-5 bg-white flex items-center gap-3">
        <LuGauge size={24} className="text-green-600" />
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
      </div>

      {/* Tabs */}
      <div className="px-8 border-b border-gray-200 bg-white flex gap-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              tab === t
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-blue-600 hover:text-blue-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-white px-8 py-4">

        {/* ── OVERVIEW ── */}
        {tab === 'Overview' && (
          <>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-gray-400">Last updated 1 day ago</span>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
                  Last 28 days <ChevronDown size={13} />
                </button>
                <button className="px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
                  Export
                </button>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-5 mb-4">
              <h2 className="text-base font-semibold text-gray-900 mb-4">Membership</h2>
              <div className="grid grid-cols-3 gap-4">
                {[{ value: '1', label: 'Total' }, { value: '1', label: 'Claimed' }, { value: '1', label: 'Monthly active' }].map((s) => (
                  <div key={s.label} className="border border-gray-200 rounded-lg p-4">
                    <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                      {s.label} <ChevronDown size={12} />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-5">
              <h2 className="text-base font-semibold text-gray-900 mb-1">Active people in your workspace</h2>
              <p className="text-sm text-gray-500 mb-4">
                See how many people are active — meaning they posted a message or read at least one channel or direct message. To see billing numbers, go to the{' '}
                <a href="#" className="text-blue-600 hover:underline">Billing Overview</a> page.
              </p>
              <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50 mb-4">
                Monthly <ChevronDown size={13} />
              </button>
              <div className="relative h-32">
                <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-400 pr-2">
                  {[5, 4, 3, 2, 1, 0].map((n) => <span key={n}>{n}</span>)}
                </div>
                <div className="ml-6 h-full flex items-end gap-1 border-b border-gray-200">
                  {chartHeights.map((h, i) => (
                    <div key={i} className="flex-1 bg-green-500 rounded-t opacity-80" style={{ height: h ? `${h}%` : '4%' }} />
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ── CHANNELS ── */}
        {tab === 'Channels' && (
          <>
            <p className="text-xs text-gray-400 mb-3">Last updated 3 days ago</p>

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-600">{channels.length} channels</span>
                <button className="text-green-700 hover:underline">Export CSV</button>
                <button className="text-green-700 hover:underline">Edit columns</button>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
                  Public channels <Info size={12} className="text-gray-400" />
                </button>
                <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
                  Last 30 Days <ChevronDown size={13} />
                </button>
                <div className="relative">
                  <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={channelSearch}
                    onChange={(e) => setChannelSearch(e.target.value)}
                    placeholder="Filter by channel name"
                    className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-48 focus:outline-none focus:ring-1 focus:ring-green-600"
                  />
                </div>
              </div>
            </div>

            <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-white border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-green-700">Name ↑</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Date created ↕</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Total membership ↕</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600 flex items-center gap-1">Messages posted ↕ <Info size={12} /></th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Members who posted ↕</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Members who viewed ↕</th>
                </tr>
              </thead>
              <tbody>
                {channels
                  .filter((c) => c.name.toLowerCase().includes(channelSearch.toLowerCase()))
                  .map((c) => (
                    <tr key={c.name} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 flex items-center gap-1 text-gray-900 font-medium">
                        <Hash size={14} className="text-gray-400 shrink-0" />{c.name}
                      </td>
                      <td className="px-4 py-3 text-gray-600">{c.created}</td>
                      <td className="px-4 py-3 text-gray-600">{c.membership}</td>
                      <td className="px-4 py-3 text-gray-600">{c.messages}</td>
                      <td className="px-4 py-3 text-gray-600">{c.posted}</td>
                      <td className="px-4 py-3 text-gray-600">{c.viewed}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </>
        )}

        {/* ── MEMBERS ── */}
        {tab === 'Members' && (
          <>
            <p className="text-xs text-gray-400 mb-3">Last updated 5 hours ago</p>

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-600">1 member</span>
                <button className="text-green-700 hover:underline">Export CSV</button>
                <button className="text-green-700 hover:underline">Edit columns</button>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
                  Last 30 Days <ChevronDown size={13} />
                </button>
                <div className="relative">
                  <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={memberSearch}
                    onChange={(e) => setMemberSearch(e.target.value)}
                    placeholder="Filter members"
                    className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-44 focus:outline-none focus:ring-1 focus:ring-green-600"
                  />
                </div>
              </div>
            </div>

            <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-white border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-green-700">Name ↑</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Account type</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Account created ↕</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600 flex items-center gap-1">Days active ↕ <Info size={12} /></th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Messages posted ↕</th>
                </tr>
              </thead>
              <tbody>
                {memberName.toLowerCase().includes(memberSearch.toLowerCase()) && (
                  <tr className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3 flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gray-200 shrink-0" />
                      <span className="font-medium text-gray-900">{memberName}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">Primary Workspace Owner</td>
                    <td className="px-4 py-3 text-gray-600">2026-03-25</td>
                    <td className="px-4 py-3 text-gray-600">2</td>
                    <td className="px-4 py-3 text-gray-600">0</td>
                  </tr>
                )}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}
