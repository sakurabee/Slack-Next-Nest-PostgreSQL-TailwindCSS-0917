'use client';

import { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BillingOverviewTab } from '@/components/ui/Admin/Element/BillingOverviewTab';
import { BillingHistoryTab } from '@/components/ui/Admin/Element/BillingHistoryTab';
import { BillingSettingsTab } from '@/components/ui/Admin/Element/BillingSettingsTab';
import { BillingContactsTab } from '@/components/ui/Admin/Element/BillingContactsTab';
import { BillingMemberChangesTab } from '@/components/ui/Admin/Element/BillingMemberChangesTab';

const TABS = ['Overview', 'History', 'Settings', 'Contacts', 'Member Changes', 'Payment Methods'];

export default function BillingPage() {
  const [tab, setTab] = useState('Overview');

  return (
    <div className="px-8 py-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <CreditCard size={20} className="text-[#1a7a4a]" />
        <h1 className="text-2xl font-bold text-gray-900">Billing</h1>
      </div>

      {/* Tab bar */}
      <div className="flex">
        {TABS.map((t) => {
          const isActive = tab === t;
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                'px-4 py-2 text-sm font-medium border -mb-px transition-colors whitespace-nowrap relative z-10',
                isActive
                  ? 'border-gray-300 border-b-white bg-white text-gray-900 font-semibold rounded-t'
                  : 'border-transparent bg-transparent text-blue-600 hover:text-blue-700'
              )}
            >
              {t}
            </button>
          );
        })}
      </div>

      {/* Content box */}
      <div className="border border-gray-300 rounded-b-lg rounded-tr-lg bg-white min-h-64 px-8 py-2">
        {tab === 'Overview' && <BillingOverviewTab />}
        {tab === 'History' && <BillingHistoryTab />}
        {tab === 'Settings' && <BillingSettingsTab />}
        {tab === 'Contacts' && <BillingContactsTab />}
        {tab === 'Member Changes' && <BillingMemberChangesTab />}
        {tab !== 'Overview' && tab !== 'History' && tab !== 'Settings' && tab !== 'Contacts' && tab !== 'Member Changes' && (
          <div className="py-16 text-center text-gray-400 text-sm">{tab} coming soon.</div>
        )}
      </div>

      {/* Footer */}
      <p className="text-sm text-gray-500 text-center mt-6">
        Questions? Visit our{' '}
        <a href="#" className="text-blue-600 font-semibold hover:underline">
          Guide to billing at Slack
        </a>
        .
      </p>
    </div>
  );
}
