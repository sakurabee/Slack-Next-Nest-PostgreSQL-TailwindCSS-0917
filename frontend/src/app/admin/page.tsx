'use client';

import { useAuth } from '@/hooks/useAuth';
import { Settings, Users, CreditCard, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const cards = [
  {
    icon: <Settings size={22} className="text-white" />,
    iconBg: 'bg-blue-500',
    title: 'Account Settings',
    desc: 'Edit your profile, update your username and password, and manage other account settings.',
    href: '/admin/Settings',
  },
  {
    icon: <Settings size={22} className="text-white" />,
    iconBg: 'bg-teal-500',
    title: 'Settings & Permissions',
    desc: 'Configure your workspace settings, permissions, and authentication preferences.',
    href: '/admin/RolePermissions',
  },
  {
    icon: <Users size={22} className="text-white" />,
    iconBg: 'bg-orange-500',
    title: 'Manage Your Workspace',
    desc: 'Invite new members and manage user permissions.',
    href: '/admin/People',
  },
  {
    icon: <CreditCard size={22} className="text-white" />,
    iconBg: 'bg-green-600',
    title: 'Billing',
    desc: 'Your workspace is on a free trial of the Pro plan.',
    href: '#',
    billing: true,
  },
];

export default function AdminHomePage() {
  const { user } = useAuth();
  const name = user?.display_name || user?.name || 'there';

  return (
    <div className="max-w-3xl mx-auto px-8 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Hey there {name}!</h1>

      <div className="space-y-3">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="flex items-start gap-4 p-5 bg-white border border-gray-200 rounded-lg hover:shadow-sm transition-shadow group"
          >
            <div className={`${card.iconBg} w-10 h-10 rounded-lg flex items-center justify-center shrink-0`}>
              {card.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900">{card.title}</p>
              <p className="text-sm text-gray-500 mt-0.5">{card.desc}</p>
              {card.billing && (
                <ul className="mt-3 text-sm text-gray-600 list-disc list-inside space-y-0.5">
                  {['Unlimited access to messages and files', 'Unlimited apps and workflows', 'Premium support', 'Slack Connect channels', 'Unlimited voice-first huddles', 'Slack AI features, if enabled'].map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {card.billing && (
                <div className="mt-4 flex gap-2">
                  <button className="px-4 py-2 bg-green-700 text-white text-sm rounded-md font-medium hover:bg-green-800">Upgrade To Pro</button>
                  <button className="px-4 py-2 border border-gray-300 text-sm rounded-md font-medium hover:bg-gray-50">Compare Plans</button>
                </div>
              )}
            </div>
            {!card.billing && (
              <ChevronRight size={18} className="text-gray-400 shrink-0 mt-1 group-hover:text-gray-600" />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
