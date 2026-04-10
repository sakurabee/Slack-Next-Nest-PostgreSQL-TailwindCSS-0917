'use client';

import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';

export default function InstalledAppsView() {
    const [search, setSearch] = useState('');
    const [accessType, setAccessType] = useState('All');
    const [installedBy, setInstalledBy] = useState('Anyone');

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Installed apps</h1>
            <p className="text-sm text-gray-500 mb-4">
                Manage the apps and services that are available to people in your organization.{' '}
                <a href="#" className="text-blue-600 hover:underline">Learn more</a>
            </p>

            <div className="flex items-center gap-3 bg-gray-100 rounded-md px-4 py-3 mb-6 text-sm text-gray-700">
                <span className="bg-purple-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">PRO</span>
                <span>
                    Adding unlimited apps, including AI apps, is a paid feature available with your free trial through{' '}
                    <strong>April 26th.</strong>{' '}
                    <a href="#" className="text-blue-600 hover:underline">Learn more</a>
                </span>
            </div>

            <div className="flex items-end gap-4 mb-4">
                <div>
                    <label className="block text-xs text-gray-600 mb-1">Description includes</label>
                    <div className="relative">
                        <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="e.g. GitHub"
                            className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-52 focus:outline-none focus:ring-1 focus:ring-gray-400" />
                    </div>
                </div>
                <div>
                    <label className="block text-xs text-gray-600 mb-1">Access type</label>
                    <div className="relative">
                        <select value={accessType} onChange={e => setAccessType(e.target.value)}
                            className="appearance-none pl-3 pr-8 py-1.5 border border-gray-300 rounded-md text-sm w-36 focus:outline-none focus:ring-1 focus:ring-gray-400 bg-white">
                            <option>All</option><option>Public</option><option>Private</option>
                        </select>
                        <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                </div>
                <div>
                    <label className="block text-xs text-gray-600 mb-1">Installed by</label>
                    <div className="relative">
                        <select value={installedBy} onChange={e => setInstalledBy(e.target.value)}
                            className="appearance-none pl-3 pr-8 py-1.5 border border-gray-300 rounded-md text-sm w-36 focus:outline-none focus:ring-1 focus:ring-gray-400 bg-white">
                            <option>Anyone</option><option>Me</option>
                        </select>
                        <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-200">
                <div className="grid grid-cols-[1fr_120px_180px] py-2 px-2 text-xs font-medium text-gray-600 border-b border-gray-200">
                    <span>Name</span><span>Steps</span><span>Date steps added</span>
                </div>
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <p className="text-base font-semibold text-gray-800 mb-1">No installed apps found.</p>
                    <p className="text-sm text-gray-500 mb-3">Once your team installs an app, it will show up here for<br />you to manage.</p>
                    <a href="#" className="text-sm text-blue-600 hover:underline">Review App Approval settings</a>
                </div>
            </div>
        </div>
    );
}
