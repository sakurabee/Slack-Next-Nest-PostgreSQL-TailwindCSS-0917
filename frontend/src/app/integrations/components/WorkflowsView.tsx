'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

export default function WorkflowsView() {
    const [search, setSearch] = useState('');

    return (
        <div>
            <div className="flex items-center gap-3 bg-gray-100 rounded-md px-4 py-3 mb-6 text-sm text-gray-700">
                <span className="text-gray-500">⏱</span>
                <span>
                    Publishing and creating workflows is a paid feature, available with your free trial through{' '}
                    <strong>April 26th.</strong>{' '}
                    <a href="#" className="text-blue-600 hover:underline">Learn more</a>
                </span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-1">Workflows</h1>
            <p className="text-sm text-gray-500 mb-6">View and manage Slack workflows for your organization.</p>

            <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-500">0 workflows</span>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded-md text-sm text-gray-600 hover:bg-gray-50">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 4h12M4 8h8M6 12h4" /></svg>
                        Filter
                    </button>
                    <div className="relative">
                        <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Filter by workflow ID or name"
                            className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-64 focus:outline-none focus:ring-1 focus:ring-gray-400" />
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-200">
                <div className="grid grid-cols-[auto_1fr_140px_140px_120px_100px] items-center px-3 py-2 text-xs font-semibold text-gray-600 border-b border-gray-200 gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                    <span className="flex items-center gap-1 cursor-pointer hover:text-gray-800">Name <span className="text-gray-400">↑</span></span>
                    <span>Status</span>
                    <span>Managers</span>
                    <span className="flex items-center gap-1">Who can run <span className="text-gray-400 text-[10px] border border-gray-400 rounded-full w-3.5 h-3.5 flex items-center justify-center">i</span></span>
                    <span>Source</span>
                </div>
                <div className="flex flex-col items-center justify-center py-24 text-center">
                    <p className="text-base font-semibold text-gray-800 mb-1">No workflows...yet</p>
                    <p className="text-sm text-gray-500 mb-2">Create new workflows in Workflow Builder.</p>
                    <a href="#" className="text-sm text-blue-600 hover:underline">Learn more about workflows</a>
                </div>
            </div>
        </div>
    );
}
