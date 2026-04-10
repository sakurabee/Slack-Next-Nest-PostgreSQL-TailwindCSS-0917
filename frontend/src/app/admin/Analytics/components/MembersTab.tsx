'use client';

import { useState } from 'react';
import { ChevronDown, Search, Info } from 'lucide-react';

export default function MembersTab({ memberName }: { memberName?: string }) {
    const [memberSearch, setMemberSearch] = useState('');
    const visible = (memberName ?? '').toLowerCase().includes(memberSearch.toLowerCase());

    return (
        <>
            <p className="text-xs px-10 pt-10 text-gray-400 mb-3">Last updated 5 hours ago</p>
            <div className="flex px-10 items-center justify-between mb-3">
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
                        <input value={memberSearch} onChange={e => setMemberSearch(e.target.value)}
                            placeholder="Filter members"
                            className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-44 focus:outline-none focus:ring-1 focus:ring-green-600" />
                    </div>
                </div>
            </div>
            <div className="border px-10 border-gray-200 rounded-lg overflow-hidden">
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
                        {visible && (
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
    );
}
