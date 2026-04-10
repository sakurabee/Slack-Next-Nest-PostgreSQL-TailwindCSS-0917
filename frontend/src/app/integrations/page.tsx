'use client';

import { useState } from 'react';
import { Search, ChevronDown, ExternalLink } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { resolveMediaUrl } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';

const WORKFLOW_APPS = [
    { name: 'Slack App', steps: 31, status: 'Allowed', manageName: 'No status', date: '2017.11.4' },
    { name: 'Slack Calendar App', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Zoom', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Asana', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Salesforce', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Calendly', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Box App', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Calendly', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Digg', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Toodledo', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Developer App', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Giphy', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Giphy', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Giphy', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Giphy', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Atlassian Product Access', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Slack', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Google Contacts', steps: 2, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Google Contacts', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Google Drive', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Google Drive', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Google News', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Government Consulting', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Government Consulting', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Guru', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Government Consulting', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Loom', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'MLObot', steps: 7, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'PandaDoc Slack', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Loom', steps: 2, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Loom', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Loom', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Lucid', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Microsoft Food', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Microsoft Co-Organizer', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Microsoft Bookings', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Microsoft Organizer', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Microsoft Team Calls', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Miro', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Monster', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'PagerDuty', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Asap', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'PagerDuty', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Asap', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Asap', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Asap', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Asana', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Salesforce', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Salesforce', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Trello', steps: 3, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Trello', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'TopTeam', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Tableau', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Trello', steps: 3, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Trello', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'TopTeam', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Okta', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
    { name: 'Vimeo', steps: 0, status: 'Allowed', manageName: 'No status', date: '2017.11.09' },
];

function WorkflowStepsView() {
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

            {/* Tabs */}
            <div className="flex gap-0 border-b border-gray-200 mb-4">
                {tabs.map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Search */}
            <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                    <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Filter by app name"
                        className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-56 focus:outline-none focus:ring-1 focus:ring-gray-400"
                    />
                </div>
                <span className="text-xs text-gray-500 ml-auto">{filtered.length} results</span>
            </div>

            {/* Table */}
            <div className="border border-gray-200 rounded-md overflow-hidden">
                <div className="grid grid-cols-[2fr_80px_120px_160px_140px_40px] bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-600 border-b border-gray-200">
                    <span>Name</span>
                    <span>Steps</span>
                    <span>Status</span>
                    <span>Manage name</span>
                    <span>Added date</span>
                    <span></span>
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

function WorkflowsView() {
    const [search, setSearch] = useState('');

    return (
        <div>
            {/* PRO banner */}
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

            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-500">0 workflows</span>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded-md text-sm text-gray-600 hover:bg-gray-50">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 4h12M4 8h8M6 12h4"/></svg>
                        Filter
                    </button>
                    <div className="relative">
                        <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Filter by workflow ID or name"
                            className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-64 focus:outline-none focus:ring-1 focus:ring-gray-400"
                        />
                    </div>
                </div>
            </div>

            {/* Table header */}
            <div className="border-t border-gray-200">
                <div className="grid grid-cols-[auto_1fr_140px_140px_120px_100px] items-center px-3 py-2 text-xs font-semibold text-gray-600 border-b border-gray-200 gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                    <span className="flex items-center gap-1 cursor-pointer hover:text-gray-800">Name <span className="text-gray-400">↑</span></span>
                    <span>Status</span>
                    <span>Managers</span>
                    <span className="flex items-center gap-1">Who can run <span className="text-gray-400 text-[10px] border border-gray-400 rounded-full w-3.5 h-3.5 flex items-center justify-center">i</span></span>
                    <span>Source</span>
                </div>

                {/* Empty state */}
                <div className="flex flex-col items-center justify-center py-24 text-center">
                    <p className="text-base font-semibold text-gray-800 mb-1">No workflows...yet</p>
                    <p className="text-sm text-gray-500 mb-2">Create new workflows in Workflow Builder.</p>
                    <a href="#" className="text-sm text-blue-600 hover:underline">Learn more about workflows</a>
                </div>
            </div>
        </div>
    );
}

const NAV_LINKS = ['Browse', 'Manage', 'Build'];

function RecommendedAppsView({ displayName }: { displayName: string }) {
    const [search, setSearch] = useState('');
    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Recommended apps</h1>
            <p className="text-sm text-gray-500 mb-6">
                These apps will appear in a recommended category in the app browser for {displayName}.
            </p>

            <p className="text-sm font-semibold text-gray-800 mb-2">Find an app to recommend</p>
            <div className="relative mb-8 max-w-2xl">
                <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search for an app..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
                />
            </div>

            <p className="text-sm font-semibold text-gray-800 mb-6">Your Recommended Apps</p>

            {/* Empty state */}
            <div className="flex flex-col items-center justify-center py-12 text-center">
                <img src="/images/recommended-apps-empty.png" alt="" className="w-28 h-28 mb-4 object-contain"
                    onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                {/* Fallback illustration */}
                <div className="w-28 h-28 mb-4 flex items-end justify-center">
                    <svg viewBox="0 0 120 100" width="120" height="100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="20" y="40" width="80" height="55" rx="4" fill="#F5A623"/>
                        <rect x="20" y="40" width="80" height="10" rx="2" fill="#E8941A"/>
                        <rect x="48" y="20" width="24" height="30" rx="3" fill="#F5A623"/>
                        <rect x="30" y="28" width="16" height="4" rx="2" fill="#4A90D9" transform="rotate(-15 30 28)"/>
                        <rect x="42" y="22" width="16" height="4" rx="2" fill="#E74C3C" transform="rotate(5 42 22)"/>
                        <rect x="55" y="18" width="16" height="4" rx="2" fill="#2ECC71" transform="rotate(-8 55 18)"/>
                        <rect x="67" y="24" width="14" height="4" rx="2" fill="#9B59B6" transform="rotate(12 67 24)"/>
                        <rect x="52" y="85" width="16" height="10" rx="2" fill="#C47A15"/>
                        <circle cx="60" cy="50" r="5" fill="#C47A15"/>
                    </svg>
                </div>
                <p className="text-base font-semibold text-gray-800 mb-1">No recommended apps at the moment</p>
                <p className="text-sm text-gray-500 mb-2">When you recommend an app, It will appear here.</p>
                <a href="#" className="text-sm text-blue-600 hover:underline">Search for an app to recommend</a>
            </div>
        </div>
    );
}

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
                <main className="flex-1 overflow-y-auto px-8 py-6">
                    {activeSidebar === 'Workflow steps, triggers, & integrations' && <WorkflowStepsView />}
                    {activeSidebar === 'Workflows' && <WorkflowsView />}
                    {activeSidebar === 'Recommended Apps' && <RecommendedAppsView displayName={displayName} />}
                    {activeSidebar !== 'Workflow steps, triggers, & integrations' && activeSidebar !== 'Workflows' && activeSidebar !== 'Recommended Apps' && <>
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">Installed apps</h1>
                    <p className="text-sm text-gray-500 mb-4">
                        Manage the apps and services that are available to people in your organization.{' '}
                        <a href="#" className="text-blue-600 hover:underline">Learn more</a>
                    </p>

                    {/* PRO banner */}
                    <div className="flex items-center gap-3 bg-gray-100 rounded-md px-4 py-3 mb-6 text-sm text-gray-700">
                        <span className="bg-purple-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">PRO</span>
                        <span>
                            Adding unlimited apps, including AI apps, is a paid feature available with your free trial through{' '}
                            <strong>April 26th.</strong>{' '}
                            <a href="#" className="text-blue-600 hover:underline">Learn more</a>
                        </span>
                    </div>

                    {/* Filters */}
                    <div className="flex items-end gap-4 mb-4">
                        <div>
                            <label className="block text-xs text-gray-600 mb-1">Description includes</label>
                            <div className="relative">
                                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="e.g. GitHub"
                                    className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-52 focus:outline-none focus:ring-1 focus:ring-gray-400"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs text-gray-600 mb-1">Access type</label>
                            <div className="relative">
                                <select
                                    value={accessType}
                                    onChange={(e) => setAccessType(e.target.value)}
                                    className="appearance-none pl-3 pr-8 py-1.5 border border-gray-300 rounded-md text-sm w-36 focus:outline-none focus:ring-1 focus:ring-gray-400 bg-white"
                                >
                                    <option>All</option>
                                    <option>Public</option>
                                    <option>Private</option>
                                </select>
                                <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs text-gray-600 mb-1">Installed by</label>
                            <div className="relative">
                                <select
                                    value={installedBy}
                                    onChange={(e) => setInstalledBy(e.target.value)}
                                    className="appearance-none pl-3 pr-8 py-1.5 border border-gray-300 rounded-md text-sm w-36 focus:outline-none focus:ring-1 focus:ring-gray-400 bg-white"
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
                        <div className="grid grid-cols-[1fr_120px_180px] py-2 px-2 text-xs font-medium text-gray-600 border-b border-gray-200">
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
                    </>}
                </main>
            </div>
        </div>
    );
}
