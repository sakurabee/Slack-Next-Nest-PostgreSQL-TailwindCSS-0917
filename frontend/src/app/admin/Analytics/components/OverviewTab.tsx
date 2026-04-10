'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { activePeopleData, filesData } from './data';
import ConversationsTabs from './ConversationsTabs';

export default function OverviewTab() {
    const [activePeriod, setActivePeriod] = useState('Monthly');

    return (
        <div className="border border-gray-200 rounded-lg ">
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
                    {[{ value: '1', label: 'Total' }, { value: '1', label: 'Claimed' }, { value: '1', label: 'Monthly active' }].map(s => (
                        <div key={s.label} className="border border-gray-200 rounded-lg p-4">
                            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                            <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">{s.label} <ChevronDown size={12} /></p>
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
                        {activePeriod} <ChevronDown size={13} />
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

            {/* Files */}
            <div className="px-5 py-5">
                <h2 className="text-base font-semibold text-gray-900">Who is uploading files</h2>
                <p className="text-xs text-gray-500 mt-1 mb-4">Learn how information is shared in your workspace.</p>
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
    );
}
