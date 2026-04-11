'use client';

import { useState } from 'react';
import { AdminHeader } from '@/components/Layout/admin/AdminHeader';
import { AdminTabShell } from '@/components/ui/Admin/Element/AdminUI';
import { BILLING_TABS } from '@/temp/billing.constants';
import type { BillingTab } from '@/types/billing.types';

import { BillingOverviewTab } from '@/components/ui/Admin/Element/BillingOverviewTab';
import { BillingHistoryTab } from '@/components/ui/Admin/Element/BillingHistoryTab';
import { BillingSettingsTab } from '@/components/ui/Admin/Element/BillingSettingsTab';
import { BillingContactsTab } from '@/components/ui/Admin/Element/BillingContactsTab';
import { BillingMemberChangesTab } from '@/components/ui/Admin/Element/BillingMemberChangesTab';
import { BillingPaymentMethodsTab } from '@/components/ui/Admin/Element/BillingPaymentMethodsTab';

export default function BillingPage() {
  const [tab, setTab] = useState<BillingTab>('Overview');

  const tabContent: Record<BillingTab, React.ReactNode> = {
    'Overview': <BillingOverviewTab />,
    'History': <BillingHistoryTab />,
    'Settings': <BillingSettingsTab />,
    'Contacts': <BillingContactsTab />,
    'Member Changes': <BillingMemberChangesTab />,
    'Payment Methods': <BillingPaymentMethodsTab onTabChange={setTab} />,
  };

  return (
    <div className="flex flex-col h-full bg-white max-w-4xl  mx-auto w-full" >
      <AdminHeader
        title="Billing"
        description="Manage your plan, payment methods, and billing contacts."
        buttonShow={false}
      />
      <div className="px-8 py-6 ">
        <AdminTabShell
          tabs={BILLING_TABS.map((t) => ({ label: t, value: t }))}
          active={tab}
          onChange={(v) => setTab(v as BillingTab)}
          maxTabWidth="max-w-[130px]"
          contentPadding="px-8 py-4"
        >
          {tabContent[tab]}
        </AdminTabShell>
        <p className="text-sm text-gray-500 text-center mt-6">
          Questions? Visit our{' '}
          <a href="#" className="text-[#1264a3] font-semibold hover:underline">
            Guide to billing at Slack
          </a>.
        </p>
      </div>
    </div>
  );
}
