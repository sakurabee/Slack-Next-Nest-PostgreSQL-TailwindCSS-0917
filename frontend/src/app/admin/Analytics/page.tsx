'use client';

import { useState } from 'react';
import { ChevronDown, Search, Hash, Info } from 'lucide-react';
import { LuGauge } from 'react-icons/lu';
import { useAuth } from '@/hooks/useAuth';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
} from 'recharts';

// Shared date labels for the last ~14 days
const dateLabels = ['Mar 25', 'Mar 27', 'Mar 29', 'Mar 31', 'Apr 2', 'Apr 4', 'Apr 6'];

const activePeopleData = dateLabels.map((date, i) => ({
  date,
  'Monthly active people': i < 5 ? 0 : 1,
  'People who posted': 0,
}));

const messagesData = dateLabels.map((date) => ({
  date,
  'Messages from members': 0,
}));

const filesData = dateLabels.map((date) => ({
  date,
  'Files Uploaded': 0,
}));

const TABS = ['Overview', 'Channels', 'Members'];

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
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-8 pt-6 pb-0 flex items-center gap-2">
        <LuGauge size={22} className="text-green-600" />
        <h1 className="text-xl font-bold text-gray-900">Analytics</h1>
      </div>

      {/* Tabs */}
      <div className="px-8 mt-3 border-b border-gray-200 flex gap-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              tab === t
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-blue-600 hover:text-blue-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Content area — white, scrollable */}
      <div className="flex-1 overflow-y-auto px-6 py-4">

        {/* ── OVERVIEW ── */}
        {tab === 'Overview' && (
          <div className="border border-gray-200 rounded-lg">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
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

            {/* Membership */}
            <div className="px-5 py-5 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900 mb-4">Membership</h2>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: '1', label: 'Total' },
                  { value: '1', label: 'Claimed' },
                  { value: '1', label: 'Monthly active' },
                ].map((s) => (
                  <div key={s.label} className="border border-gray-200 rounded-lg p-4">
                    <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                      {s.label} <ChevronDown size={12} />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Active people */}
            <div className="px-5 py-5 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900">Active people in your workspace</h2>
              <p className="text-xs text-gray-500 mt-1 mb-3">
                See how many people are active — meaning they posted a message or read at least one channel or direct message.
                To see billing numbers, go to the Billing Overview page.
              </p>
              <div className="mb-3">
                <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
                  Monthly <ChevronDown size={13} />
                </button>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={activePeopleData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                  <Tooltip />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="Monthly active people" stroke="#4ade80" dot={false} strokeWidth={2} />
                  <Line type="monotone" dataKey="People who posted" stroke="#a78bfa" dot={false} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Where conversations happen */}
            <div className="px-5 py-5 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900">Where conversations happen</h2>
              <p className="text-xs text-gray-500 mt-1 mb-3">
                Understand where your members have conversations, and where messages are most commonly read.
                Most messages will have multiple readers.
              </p>
              <ConversationsTabs />
            </div>

            {/* Who is uploading files */}
            <div className="px-5 py-5">
              <h2 className="text-base font-semibold text-gray-900">Who is uploading files</h2>
              <p className="text-xs text-gray-500 mt-1 mb-4">
                Learn how information is shared in your workspace.
              </p>
              <div className="mb-1">
                <p className="text-2xl font-bold text-gray-900">0</p>
                <p className="text-xs text-gray-500">Files uploaded</p>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={filesData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                  <Tooltip />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="Files Uploaded" stroke="#4ade80" dot={false} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-400 mt-4 font-medium">A quick note about analytics</p>
              <p className="text-xs text-gray-400 mt-1">
                Some people post a lot of little messages. Others try to get it all in one. This data is best used for
                understanding your whole organization&apos;s use of Slack, not evaluating an individual&apos;s performance.
              </p>
            </div>
          </div>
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
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-white border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-green-700">Name ↑</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Date created ↕</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Total membership ↕</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Messages posted ↕</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Members who posted ↕</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Members who viewed ↕</th>
                  </tr>
                </thead>
                <tbody>
                  {channels
                    .filter((c) => c.name.toLowerCase().includes(channelSearch.toLowerCase()))
                    .map((c) => (
                      <tr key={c.name} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <span className="flex items-center gap-1 text-gray-900 font-medium">
                            <Hash size={14} className="text-gray-400 shrink-0" />{c.name}
                          </span>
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
            </div>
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
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-white border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-green-700">Name ↑</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Account type</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Account created ↕</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">
                      <span className="flex items-center gap-1">Days active ↕ <Info size={12} /></span>
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Messages posted ↕</th>
                  </tr>
                </thead>
                <tbody>
                  {memberName.toLowerCase().includes(memberSearch.toLowerCase()) && (
                    <tr className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gray-200 shrink-0" />
                          <span className="font-medium text-gray-900">{memberName}</span>
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600">Primary Workspace Owner</td>
                      <td className="px-4 py-3 text-gray-600">2026-03-25</td>
                      <td className="px-4 py-3 text-gray-600">2</td>
                      <td className="px-4 py-3 text-gray-600">0</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const CONV_TABS = ['When messages are sent', 'Where people are reading', 'Where messages are sent'];

function ConversationsTabs() {
  const [activeConvTab, setActiveConvTab] = useState('When messages are sent');

  return (
    <>
      <div className="flex gap-4 border-b border-gray-200 mb-4">
        {CONV_TABS.map((t) => (
          <button
            key={t}
            onClick={() => setActiveConvTab(t)}
            className={`pb-2 text-xs font-medium border-b-2 transition-colors ${
              activeConvTab === t
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mb-1">
        <p className="text-2xl font-bold text-gray-900">0</p>
        <p className="text-xs text-gray-500">Messages from members</p>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={messagesData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
          <Tooltip />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="Messages from members" stroke="#a78bfa" dot={false} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </>
  );
}
