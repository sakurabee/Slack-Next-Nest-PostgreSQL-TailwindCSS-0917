'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { messagesData } from './data';

const CONV_TABS = ['When messages are sent', 'Where people are reading', 'Where messages are sent'];

export default function ConversationsTabs() {
    const [activeConvTab, setActiveConvTab] = useState('When messages are sent');

    return (
        <>
            <div className="flex gap-4 border-b border-gray-200 mb-4">
                {CONV_TABS.map(t => (
                    <button key={t} onClick={() => setActiveConvTab(t)}
                        className={`pb-2 text-xs font-medium border-b-2 transition-colors ${activeConvTab === t ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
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
