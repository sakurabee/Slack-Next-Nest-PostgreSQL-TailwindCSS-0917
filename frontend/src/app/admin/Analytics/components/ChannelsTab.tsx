'use client';

import { useState } from 'react';
import { ChevronDown, Search, Hash, Info } from 'lucide-react';
import { channels } from './data';

export default function ChannelsTab() {
    const [channelSearch, setChannelSearch] = useState('');
    const filtered = channels.filter(c => c.name.toLowerCase().includes(channelSearch.toLowerCase()));

    return (
        <>
            <p className="text-xs px-10 pt-5 text-gray-400 mb-3">Last updated 3 days ago</p>
            <div className=" px-10 flex items-center justify-between mb-3">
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
                        <input value={channelSearch} onChange={e => setChannelSearch(e.target.value)}
                            placeholder="Filter by channel name"
                            className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-48 focus:outline-none focus:ring-1 focus:ring-green-600" />
                    </div>
                </div>
            </div>
            <div className="border px-10 border-gray-200 rounded-lg overflow-hidden">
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
                        {filtered.map(c => (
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
    );
}
