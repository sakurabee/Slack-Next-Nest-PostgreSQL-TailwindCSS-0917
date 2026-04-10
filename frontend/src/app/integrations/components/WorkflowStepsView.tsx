'use client';

import { useState } from 'react';
import { Search, ExternalLink } from 'lucide-react';
import { WORKFLOW_APPS } from './data';

export default function WorkflowStepsView() {
    const [search, setSearch] = useState('');
    const [activeTab, setActiveTab] = useState('Connectors');
    const tabs = ['Connectors', 'Functions', 'Webhooks'];
    const filtered = WORKFLOW_APPS.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Workflow steps, triggers, &amp; Integrations</h1>
            <p className="text-sm text-gray-500 mb-1">
                Workflow Builder steps, triggers, and integrations allow apps to add custom steps and triggers to workflows, or connect to external services via integrations.{' '}
                <a href="#" className="text-blue-600 hover:underline inline-flex items-center gap-0.5">Learn more <ExternalLink size={11} /></a>
            </p>
            <p className="text-xs text-gray-400 mb-4">
                Go to <a href="#" className="text-blue-600 hover:underline">workflow settings</a> to manage who can create and share workflows in your workspace.
            </p>

            <div className="flex gap-0 border-b border-gray-200 mb-4">
                {tabs.map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                        {tab}
                    </button>
                ))}
            </div>

            <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                    <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Filter by app name"
                        className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-56 focus:outline-none focus:ring-1 focus:ring-gray-400" />
                </div>
                <span className="text-xs text-gray-500 ml-auto">{filtered.length} results</span>
            </div>

            <div className="border border-gray-200 rounded-md overflow-hidden">
                <div className="grid grid-cols-[2fr_80px_120px_160px_140px_40px] bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-600 border-b border-gray-200">
                    <span>Name</span><span>Steps</span><span>Status</span><span>Manage name</span><span>Added date</span><span></span>
                </div>
                <div className="divide-y divide-gray-100 max-h-[60vh] overflow-y-auto">
                    {filtered.map((app, i) => (
                        <div key={i} className="grid grid-cols-[2fr_80px_120px_160px_140px_40px] px-3 py-2 text-sm items-center hover:bg-gray-50">
                            <span className="font-medium text-gray-800 truncate">{app.name}</span>
                            <span className="text-gray-600">{app.steps > 0 ? app.steps : '—'}</span>
                            <span className="text-gray-600">{app.status}</span>
                            <span className="text-gray-400 text-xs">{app.manageName}</span>
                            <span className="text-gray-400 text-xs">{app.date}</span>
                            <button className="text-gray-400 hover:text-gray-600 text-lg leading-none">···</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
