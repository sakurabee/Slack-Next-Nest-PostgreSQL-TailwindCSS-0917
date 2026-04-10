'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { api } from '@/services/api';
import { resolveMediaUrl } from '@/lib/utils';
import {
  Settings, Users, CreditCard, ChevronRight,
  Sliders, BarChart2, RefreshCw,
} from 'lucide-react';
import Link from 'next/link';

const topCards = [
  {
    icon: <Settings size={18} className="text-white" />,
    iconBg: 'bg-[#1264a3]',
    title: 'Settings & Permissions',
    desc: 'Configure workspace settings, permissions, and authentication preferences.',
    href: '/admin/Settings',
  },
  {
    icon: <Users size={18} className="text-white" />,
    iconBg: 'bg-orange-500',
    title: 'Manage Your Workspace',
    desc: 'Invite new members and manage user permissions.',
    href: '/admin/People',
  },
];

const billingBenefits = [
  'Unlimited access to messages and files',
  'Unlimited apps and workflows',
  'Premium support',
  'Slack Connect channels',
  'Unlimited voice-first huddles',
  'Slack AI features, if enabled',
];

const bottomCards = [
  {
    icon: <Sliders size={18} className="text-white" />,
    iconBg: 'bg-[#1a7a4a]',
    title: 'Customize Slack',
    desc: 'Use these settings to make Slack your own.',
    href: '/admin/Settings/Customize',
  },
  {
    icon: <BarChart2 size={18} className="text-white" />,
    iconBg: 'bg-gray-700',
    title: 'Analytics',
    desc: 'View stats for your workspace, including activity, files, and integrations.',
    href: '/admin/Analytics',
  },
];

const appIcons = [
  { name: 'Dropbox', bg: 'bg-blue-500', letter: 'D' },
  { name: 'Trello', bg: 'bg-blue-400', letter: 'T' },
  { name: 'Google Drive', bg: 'bg-yellow-400', letter: 'G' },
  { name: 'GitHub', bg: 'bg-gray-900', letter: 'GH' },
  { name: 'Twitter', bg: 'bg-sky-400', letter: 'X' },
  { name: 'Hangouts', bg: 'bg-green-500', letter: 'H' },
];

const footerLinks = [
  'Tour', 'Download Apps', 'Brand Guidelines', 'Help',
  'API', 'Pricing', 'Contact', 'Policies', 'Our Blog', 'Sign Out',
];

export default function AdminHomePage() {
  const { user } = useAuth();
  const [workspaceName, setWorkspaceName] = useState('');

  const name = user?.display_name || user?.name || 'there';
  const avatarUrl = resolveMediaUrl(user?.avatar);
  const displayName = user?.display_name || user?.name || 'User';

  useEffect(() => {
    const wsId =
      typeof window !== 'undefined'
        ? localStorage.getItem('currentWorkspaceId')
        : null;
    if (!wsId) return;
    api
      .get(`/workspaces/${wsId}`)
      .then((res: any) => {
        if (res?.ok && res?.workspace?.name) setWorkspaceName(res.workspace.name);
      })
      .catch(() => { });
  }, []);

  return (
    <div className="max-w-[960px] mx-auto px-8 py-10">

      {/* Greeting */}
      <div className="flex items-center gap-3 mb-6">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={displayName}
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          <div className="w-10 h-10 rounded-lg bg-[#4a154b] flex items-center justify-center text-white text-sm font-bold">
            {displayName[0]?.toUpperCase()}
          </div>
        )}
        <h1 className="text-[28px] font-bold text-gray-900">
          Hi, {name}{workspaceName ? ` — ${workspaceName}` : ''}
        </h1>
      </div>

      {/* Account Settings quick card */}
      <div className="bg-white border border-gray-200 rounded-lg mb-4">
        <Link
          href="/admin/Settings"
          className="flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors group rounded-lg"
        >
          <div className="w-10 h-10 rounded-lg bg-[#1264a3] flex items-center justify-center shrink-0">
            <Settings size={18} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-900">Account Settings</p>
            <p className="text-sm text-gray-500 mt-0.5">
              Edit your profile, update your username and password, and manage other account settings.
            </p>
          </div>
          <ChevronRight size={16} className="text-gray-400 shrink-0 group-hover:text-gray-600" />
        </Link>
      </div>

      {/* Main cards */}
      <div className="bg-white border border-gray-200 rounded-lg mb-4 divide-y divide-gray-100">
        {topCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors group"
          >
            <div className={`${card.iconBg} w-10 h-10 rounded-lg flex items-center justify-center shrink-0`}>
              {card.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900">{card.title}</p>
              <p className="text-sm text-gray-500 mt-0.5">{card.desc}</p>
            </div>
            <ChevronRight size={16} className="text-gray-400 shrink-0 mt-1 group-hover:text-gray-600" />
          </Link>
        ))}

        {/* Billing */}
        <div className="p-5">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#1a7a4a] flex items-center justify-center shrink-0">
              <CreditCard size={18} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">Billing</p>
              <p className="text-sm text-gray-500 mt-0.5">
                Your workspace is on a free trial of the{' '}
                <span className="font-medium text-gray-700">Pro plan</span>.
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Adding your payment details will ensure you don't lose these benefits:
              </p>
              <ul className="mt-2 text-sm text-gray-600 list-disc list-inside space-y-0.5">
                {billingBenefits.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <div className="mt-4 flex gap-2">
                <button className="px-4 py-2 bg-[#1a7a4a] text-white text-sm rounded-md font-medium hover:bg-[#166040] transition-colors">
                  Upgrade to Pro
                </button>
                <button className="px-4 py-2 border border-gray-300 text-sm rounded-md font-medium hover:bg-gray-50 transition-colors">
                  Compare plans
                </button>
              </div>
            </div>
          </div>
        </div>

        {bottomCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors group"
          >
            <div className={`${card.iconBg} w-10 h-10 rounded-lg flex items-center justify-center shrink-0`}>
              {card.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900">{card.title}</p>
              <p className="text-sm text-gray-500 mt-0.5">{card.desc}</p>
            </div>
            <ChevronRight size={16} className="text-gray-400 shrink-0 mt-1 group-hover:text-gray-600" />
          </Link>
        ))}
      </div>

      {/* Applications */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <div className="flex items-center gap-2 mb-2">
          <RefreshCw size={16} className="text-orange-500" />
          <h2 className="text-[16px] font-bold text-gray-900">Applications</h2>
        </div>
        <p className="text-sm text-gray-500 mb-5">
          Applications let you automatically pull information and activity from outside tools into Slack.
          Get started with some of our most popular applications:
        </p>
        <div className="flex items-center justify-center gap-5 mb-5">
          {appIcons.map((app) => (
            <div
              key={app.name}
              title={app.name}
              className={`w-12 h-12 rounded-xl ${app.bg} flex items-center justify-center text-white font-bold text-sm cursor-pointer hover:opacity-90 transition-opacity shadow-sm`}
            >
              {app.letter}
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          <button className="flex items-center gap-2 px-5 py-2 bg-[#1a7a4a] text-white text-sm rounded-md font-medium hover:bg-[#166040] transition-colors">
            <RefreshCw size={13} /> View Slack Marketplace
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-gray-400">
        {footerLinks.map((link) => (
          <a key={link} href="#" className="hover:text-gray-600 hover:underline">
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}
