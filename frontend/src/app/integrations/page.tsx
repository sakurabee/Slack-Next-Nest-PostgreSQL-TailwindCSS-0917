'use client';

import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { resolveMediaUrl } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';

const NAV_LINKS = ['Browse', 'Manage', 'Build'];

const SIDEBAR_ITEMS = [
    { label: 'Installed Apps', active: true },
    { label: 'Workflow steps, triggers, & integrations' },
    { label: 'Workflows' },
    { label: 'Recommended Apps' },
    { label: 'Custom Inte   grations' },
    { label: 'Deactivated Apps' },
    { label: 'Connected Accounts' },
    { label: 'Muted Apps' },
    { label: 'App Management Settings' },
    { label: 'Activity Log' },
];

export default function IntegrationsPage() {
    const [search, setSearch] = useState('');
    const [accessType, setAccessType] = useState('All');
    const [installedBy, setInstalledBy] = useState('Anyone');
    const [activeNav, setActiveNav] = useState('Manage');
    const [activeSidebar, setActiveSidebar] = useState('Installed Apps');
    const { user } = useAuth();
    const displayName = user?.display_name || user?.name || 'User';
    const avatarUrl = resolveMediaUrl(user?.avatar);

    return (
        <div className="flex flex-col h-screen bg-white">
            {/* Top nav */}
            <header className="flex fixed shadow-md justify-between items-center w-full h-[60px] pl-5 pr-3 border-gray-200 gap-4 shrink-0">
                {/* Slack logo */}
                <Link href="/admin" className="flex items-center gap-1.5 mr-2">
                    <Image alt='slack' src="/slack-logo-black.png" width={100} height={15} />
                </Link>

                <div className='flex '>

                    {/* Search */}
                    <div className="relative mr-8 flex-1 h-[36px] w-[360px] mx-auto">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" />
                        <input
                            placeholder="Search Slack Marketplace"
                            className="w-full pl-9 pr-3 py-1.5 border border-gray-500 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
                        />
                    </div>

                    {/* Nav links */}
                    <nav className="flex items-center gap-3 ml-2">
                        {NAV_LINKS.map((n) => (
                            <button
                                key={n}
                                onClick={() => setActiveNav(n)}
                                className={`text-sm font-bold transition-colors ${activeNav === n ? 'text-gray-900' : 'text-gray-500 hover:text-gray-800'}`}
                            >
                                {n}
                            </button>
                        ))}
                    </nav>

                    {/* User */}
                    <div className="flex items-center w-[197px] px-2 justify-between h-[36px] border rounded-xl ml-4 cursor-pointer">
                        <div className='w-[96.73px] h-[20px] gap-2 flex items-center '>

                            {avatarUrl ? (
                                <img src={avatarUrl} alt={displayName} className="w-5 h-5 rounded object-cover" />
                            ) : (
                                <div className="w-7 h-7 rounded-[5px] bg-green-600 flex items-center justify-center text-white text-xs font-bold">
                                    {displayName[0]?.toUpperCase()}
                                </div>
                            )}
                            <span className="text-lg  font-bold text-gray-800">{displayName}</span>
                        </div>
                        <ChevronDown size={14} className="text-gray-500" />
                    </div>
                </div>
            </header>

            <div className="flex flex-1 pt-25 pl-10 overflow-hidden">
                {/* Left sidebar */}
                <aside className="w-[225px]  mr-10  border-gray-200  shrink-0 overflow-y-auto">
                    <p className="px-2 text-[18px] font-[Slack-Lato Slack-Fractions appleLogo sans-serif] font-bold text-gray-700 tracking-wide ">Manage</p>
                    {SIDEBAR_ITEMS.map((item) => (
                        <button
                            key={item.label}
                            onClick={() => setActiveSidebar(item.label)}
                            className={`w-full text-left px-2 rounded-[5px] py-1.5 text-sm transition-colors ${activeSidebar === item.label
                                ? 'bg-[#1264A3] text-white font-medium'
                                : 'text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </aside>

                {/* Main content */}
                <main className="flex-1 overflow-y-auto pr-10">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-1">Installed apps</h1>
                        <p className="text-sm text-gray-500 mb-15">
                            Manage the apps and services that are available to people in your organization.{' '}
                            <a href="#" className="text-blue-600 hover:underline">Learn more</a>
                        </p>
                    </div>

                    {/* PRO banner */}
                    <div className="flex border border-gray-300  gap-3 w-full h-[48px] bg-[#F4EDE4] rounded-xl px-4 py-3 mb-6 text-sm text-gray-700">
                        <span className="bg-[#83388A] h-4 flex items-center mt-0.5 text-white text-[11px] font-bold px-1.5 rounded">PRO</span>
                        <span>
                            Adding unlimited apps, including AI apps, is a paid feature available with your free trial through{' '}
                            <strong>April 26th.</strong>{' '}
                            <a href="#" className="text-blue-600 hover:underline">Learn more</a>
                        </span>
                    </div>

                    {/* Filters */}
                    <div className="flex items-end gap-4 mb-4">
                        <div>
                            <label className="block text-[16px] text-gray-900 font-bold mb-1">Description includes</label>
                            <div className="relative">
                                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-700" />
                                <input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="e.g. GitHub"
                                    className="pl-8 pr-3 py-1.5 border border-gray-500 rounded-md text-sm w-61 h-9 focus:outline-none focus:ring-1 focus:ring-gray-400"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-[16px] text-gray-900 font-bold mb-1">Access type</label>
                            <div className="relative">
                                <select
                                    value={accessType}
                                    onChange={(e) => setAccessType(e.target.value)}
                                    className="appearance-none pl-3 pr-8 py-1.5 border border-gray-500 rounded-md text-sm w-40 h-9 focus:outline-none focus:ring-1 focus:ring-gray-400 bg-white"
                                >
                                    <option>All</option>
                                    <option>Public</option>
                                    <option>Private</option>
                                </select>
                                <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-[16px] text-gray-900 font-bold mb-1">Installed by</label>
                            <div className="relative">
                                <select
                                    value={installedBy}
                                    onChange={(e) => setInstalledBy(e.target.value)}
                                    className="appearance-none pl-3 pr-8 py-1.5 border border-gray-500 rounded-md text-sm w-40 h-9 focus:outline-none focus:ring-1 focus:ring-gray-400 bg-white"
                                >
                                    <option>Anyone</option>
                                    <option>Me</option>
                                </select>
                                <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="border-t border-gray-200">
                        <div className="grid grid-cols-[2fr_1fr_1fr] py-2 px-2 text-xs font-bold text-gray-800 border-b border-gray-200">
                            <span>Name</span>
                            <span>Steps</span>
                            <span>Date steps added</span>
                        </div>

                        {/* Empty state */}
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <p className="text-base font-semibold text-gray-800 mb-1">No installed apps found.</p>
                            <p className="text-sm text-gray-500 mb-3">
                                Once your team installs an app, it will show up here for<br />you to manage.
                            </p>
                            <a href="#" className="text-sm text-blue-600 hover:underline">Review App Approval settings</a>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
