'use client';

import { useAuth } from '@/hooks/useAuth';
import { Settings, Users, CreditCard, ChevronRight, Sliders, BarChart2, RefreshCw } from 'lucide-react';
import { resolveMediaUrl } from '@/lib/utils';
import Link from 'next/link';

const topCards = [

  {
    icon: <Settings size={20} className="text-white" />,
    iconBg: 'bg-teal-500',
    title: 'Settings & Permissions',
    desc: 'Configure your workspace settings, permissions, and authentication preferences.',
    href: '/admin/Settings',
  },
  {
    icon: <Users size={20} className="text-white" />,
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
    icon: <Sliders size={20} className="text-white" />,
    iconBg: 'bg-green-700',
    title: 'Customize Slack',
    desc: 'Use these settings to make Slack your own.',
    href: '/admin/Settings/Customize',
  },
  {
    icon: <BarChart2 size={20} className="text-white" />,
    iconBg: 'bg-gray-700',
    title: 'Analytics',
    desc: 'View stats for your workspace, including activity, files, and integrations.',
    href: '/admin/Analytics',
  },
];

const appIcons = [
  { name: 'Dropbox', bg: 'bg-blue-500', letter: 'D', color: 'text-white' },
  { name: 'Trello', bg: 'bg-blue-400', letter: 'T', color: 'text-white' },
  { name: 'Google Drive', bg: 'bg-yellow-400', letter: 'G', color: 'text-white' },
  { name: 'GitHub', bg: 'bg-gray-900', letter: 'GH', color: 'text-white' },
  { name: 'Twitter', bg: 'bg-sky-400', letter: 'X', color: 'text-white' },
  { name: 'Hangouts', bg: 'bg-green-500', letter: 'H', color: 'text-white' },
];

const footerLinks = ['Tour', 'Download Apps', 'Brand Guidelines', 'Help', 'API', 'Pricing', 'Contact', 'Policies', 'Our Blog', 'Sign Out'];

export default function AdminHomePage() {
  const { user } = useAuth();
  const name = user?.display_name || user?.name || 'there';
  const avatarUrl = resolveMediaUrl(user?.avatar);
  const displayName = user?.display_name || user?.name || 'User';

  return (
    <div className=" max-w-[1040px] mx-auto   px-8 py-10">
      <div className='flex mb-2 items-center'>
        {avatarUrl ? (
          <img src={avatarUrl} alt={displayName} className="w-10 h-10 rounded-full object-cover" />
        ) : (
          <div className="w-[32px] h-[32px] rounded-[5px] bg-green-600 flex items-center justify-center text-white text-xs font-bold">
            {displayName[0]?.toUpperCase()}
          </div>
        )}
        <h1 className="text-[32px] font-bold text-gray-900 ">¡Hola, {name}!</h1>

      </div>

      <div className='bg-white border h-[130px] border-gray-200 p-4 rounded-lg mb-10 
      divide-y divide-gray-100 inset-ring-yellow-950 '>
  
          <Link
            key='Account Settings'
            href='/admin/Settings'
            className="flex items-start w-auto hover:bg-gray-50 border border-white
            m-1 hover:border-gray-300 rounded-lg gap-4 p-5 transition-colors group"
          >
            <div className={` w-12 bg-blue-500 h-12 rounded-lg flex items-center justify-center shrink-0`}>
              <Settings size={20} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900">Account Settings</p>
              <p className="text-sm text-gray-500 mt-0.5">Edit your profile, update your username and password, and manage other account settings.</p>
            </div>
            {/* <ChevronRight size={18} className="text-gray-400 shrink-0 mt-1 group-hover:text-gray-600" /> */}
          </Link>
      
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4 divide-y divide-gray-100">


        {topCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="flex items-start  gap-4 p-5 hover:bg-gray-50 transition-colors group border border-white
            m-1 hover:border-gray-300 rounded-lg"
          >
            <div className={`${card.iconBg}  w-12 h-12 rounded-lg flex items-center justify-center shrink-0`}>
              {card.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900">{card.title}</p>
              <p className="text-sm text-gray-500 mt-0.5">{card.desc}</p>
            </div>
            <ChevronRight size={18} className="text-gray-400 shrink-0 mt-1 group-hover:text-gray-600" />
          </Link>
        ))}

        {/* Billing row */}
        <div className="p-5">
          <div className="flex items-start gap-4">
            <div className="bg-green-600 w-10 h-10 rounded-lg flex items-center justify-center shrink-0">
              <CreditCard size={20} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">Billing</p>
              <p className="text-sm text-gray-500 mt-0.5">
                Your workspace is on a free trial of the <span className="font-medium text-gray-700">Pro plan</span>.
              </p>
              <p className="text-sm text-gray-500 mt-2">Adding your payment details will ensure you don't lose these benefits:</p>
              <ul className="mt-2 text-sm text-gray-600 list-disc list-inside space-y-0.5">
                {billingBenefits.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <div className="mt-4 flex gap-2">
                <button className="px-4 py-2 bg-green-700 text-white text-sm rounded-md font-medium hover:bg-green-800">Upgrade To Pro</button>
                <button className="px-4 py-2 border border-gray-300 text-sm rounded-md font-medium hover:bg-gray-50">Compare Plans</button>
              </div>
            </div>
          </div>
        </div>

        {/* Customize & Analytics */}
        {bottomCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors group border border-white
            m-1 hover:border-gray-300 rounded-lg"
          >
            <div className={`${card.iconBg} w-10 h-10 rounded-lg flex items-center justify-center shrink-0`}>
              {card.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900">{card.title}</p>
              <p className="text-sm text-gray-500 mt-0.5">{card.desc}</p>
            </div>
            <ChevronRight size={18} className="text-gray-400 shrink-0 mt-1 group-hover:text-gray-600" />
          </Link>
        ))}
      </div>

      {/* Applications card */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-10">
        <div className="flex items-center gap-2 mb-2">
          <RefreshCw size={18} className="text-orange-500" />
          <h2 className="text-lg font-bold text-gray-900">Applications</h2>
        </div>
        <p className="text-sm text-gray-500 mb-6">
          Applications let you automatically pull information and activity from outside tools into Slack in a way that's timely, relevant, and searchable. Get started with some of our most popular applications:
        </p>

        {/* App icons */}
        <div className="flex items-center justify-center gap-6 mb-6">
          {appIcons.map((app) => (
            <div
              key={app.name}
              title={app.name}
              className={`w-14 h-14 rounded-2xl ${app.bg} flex items-center justify-center ${app.color} font-bold text-lg cursor-pointer hover:opacity-90 transition-opacity shadow-sm`}
            >
              {app.letter}
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-green-700 text-white text-sm rounded-md font-medium hover:bg-green-800">
            <RefreshCw size={14} /> View Slack Marketplace
          </button>
        </div>
      </div>

      {/* Footer links */}
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-gray-400">
        {footerLinks.map((link) => (
          <a key={link} href="#" className="hover:text-gray-600 hover:underline">{link}</a>
        ))}
      </div>
    </div>
  );
}
