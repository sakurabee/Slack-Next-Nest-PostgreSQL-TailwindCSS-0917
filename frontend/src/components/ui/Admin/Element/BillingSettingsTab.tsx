'use client';

import { useState } from 'react';
import { COUNTRIES } from '../../../../temp/billingConstants';
import { GreenButton, FormField, Divider, inputCls } from './BillingUI';
import type { PurchaseRole } from '../../../../types/billingTypes';

export function BillingSettingsTab() {
  const [orgName, setOrgName]       = useState('');
  const [country, setCountry]       = useState('Afghanistan');
  const [address, setAddress]       = useState('');
  const [purchaseRole, setPurchaseRole] = useState<PurchaseRole>('any');
  const [freeTrial, setFreeTrial]   = useState(true);

  return (
    <div className="space-y-8 py-2">
      {/* Company name & address */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-1">Company name &amp; address</h2>
          <p className="text-sm text-gray-600">
            This information will be included on all billing invoices on your account.
          </p>
        </div>

        <FormField label="Organization name">
          <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} className={inputCls} />
        </FormField>

        <FormField label="Country or region">
          <div className="relative">
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className={`${inputCls} appearance-none pr-8`}
            >
              {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">▾</span>
          </div>
        </FormField>

        <FormField label="Address line 1">
          <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} className={inputCls} />
        </FormField>

        <GreenButton>Save Settings</GreenButton>
      </section>

      <Divider />

      {/* Purchasing & free trials */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Purchasing &amp; free trials</h2>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-gray-800">Who can purchase Slack:</p>
          {([
            { value: 'any',    label: 'Any Full Member of this workspace' },
            { value: 'owners', label: 'Only Workspace Owners' },
          ] as const).map(({ value, label }) => (
            <label key={value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="purchaseRole"
                checked={purchaseRole === value}
                onChange={() => setPurchaseRole(value)}
                className="accent-blue-600 w-4 h-4"
              />
              <span className="text-sm text-gray-800">{label}</span>
            </label>
          ))}
        </div>

        <div className="space-y-1">
          <p className="text-sm font-semibold text-gray-800">Free trial enrollment</p>
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={freeTrial}
              onChange={(e) => setFreeTrial(e.target.checked)}
              className="accent-[#1a7a4a] w-4 h-4 mt-0.5 shrink-0"
            />
            <div>
              <p className="text-sm text-gray-800">Allow free trials to start automatically</p>
              <p className="text-xs text-gray-500 leading-relaxed">
                Slack occasionally provides free trials to teams we believe would benefit from
                premium features. You won&apos;t be charged when the trial ends.
              </p>
            </div>
          </label>
        </div>

        <GreenButton>Save Settings</GreenButton>
      </section>
    </div>
  );
}
