'use client';

import { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { cn } from '@/lib/utils';

import { BILLING_TABS } from '@/components/ui/Admin/Element/billing.constants';
import type { BillingTab } from '@/components/ui/Admin/Element/billing.types';

import { BillingOverviewTab }       from '@/components/ui/Admin/Element/BillingOverviewTab';
import { BillingHistoryTab }        from '@/components/ui/Admin/Element/BillingHistoryTab';
import { BillingSettingsTab }       from '@/components/ui/Admin/Element/BillingSettingsTab';
import { BillingContactsTab }       from '@/components/ui/Admin/Element/BillingContactsTab';
import { BillingMemberChangesTab }  from '@/components/ui/Admin/Element/BillingMemberChangesTab';
import { BillingPaymentMethodsTab } from '@/components/ui/Admin/Element/BillingPaymentMethodsTab';

export default function BillingPage() {
  const [tab, setTab] = useState<BillingTab>('Overview');

  // Tab → component map keeps the JSX clean and makes adding new tabs trivial
  const tabContent: Record<BillingTab, React.ReactNode> = {
    'Overview':        <BillingOverviewTab />,
    'History':         <BillingHistoryTab />,
    'Settings':        <BillingSettingsTab />,
    'Contacts':        <BillingContactsTab />,
    'Member Changes':  <BillingMemberChangesTab />,
    'Payment Methods': <BillingPaymentMethodsTab onTabChange={setTab} />,
  };

  return (
    <div className="px-8 py-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <CreditCard size={20} className="text-[#1a7a4a]" />
        <h1 className="text-2xl font-bold text-gray-900">Billing</h1>
      </div>

      {/* Tab bar — active tab merges into the content box below */}
      <div className="flex">
        {BILLING_TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            title={t}
            className={cn(
              'max-w-[130px] px-4 py-2 text-sm font-medium border -mb-px transition-colors',
              'relative z-10 overflow-hidden text-ellipsis whitespace-nowrap',
              tab === t
                ? 'border-gray-300 border-b-white bg-white text-gray-900 font-semibold rounded-t'
                : 'border-transparent bg-transparent text-blue-600 hover:text-blue-700'
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Content box */}
      <div className="border border-gray-300 rounded-b-lg rounded-tr-lg bg-white px-8 py-4">
        {tabContent[tab]}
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
