'use client';

import { useState } from 'react';

const COUNTRIES = [
  'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Australia', 'Austria',
  'Bangladesh', 'Belgium', 'Brazil', 'Canada', 'Chile', 'China', 'Colombia',
  'Denmark', 'Egypt', 'Finland', 'France', 'Germany', 'Ghana', 'Greece',
  'Hungary', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel',
  'Italy', 'Japan', 'Jordan', 'Kenya', 'Malaysia', 'Mexico', 'Morocco',
  'Netherlands', 'New Zealand', 'Nigeria', 'Norway', 'Pakistan', 'Peru',
  'Philippines', 'Poland', 'Portugal', 'Romania', 'Russia', 'Saudi Arabia',
  'South Africa', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Thailand',
  'Turkey', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States',
  'Vietnam',
];

export function BillingSettingsTab() {
  const [orgName, setOrgName] = useState('');
  const [country, setCountry] = useState('Afghanistan');
  const [address, setAddress] = useState('');
  const [purchaseRole, setPurchaseRole] = useState<'any' | 'owners'>('any');
  const [freeTrial, setFreeTrial] = useState(true);

  return (
    <div className="space-y-8 py-2">
      {/* ── Company name & address ── */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-1">Company name &amp; address</h2>
          <p className="text-sm text-gray-600">
            This information will be included on all billing invoices on your account.
          </p>
        </div>

        {/* Organization name */}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-800">Organization name</label>
          <input
            type="text"
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
          />
        </div>

        {/* Country or region */}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-800">Country or region</label>
          <div className="relative">
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 pr-8"
            >
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">▾</span>
          </div>
        </div>

        {/* Address line 1 */}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-800">Address line 1</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
          />
        </div>

        <button className="px-4 py-2 bg-[#1a7a4a] hover:bg-[#166040] text-white text-sm font-semibold rounded transition-colors">
          Save Settings
        </button>
      </section>

      <hr className="border-gray-200" />

      {/* ── Purchasing & free trials ── */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Purchasing &amp; free trials</h2>

        {/* Who can purchase */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-gray-800">Who can purchase Slack:</p>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="purchaseRole"
              checked={purchaseRole === 'any'}
              onChange={() => setPurchaseRole('any')}
              className="accent-blue-600 w-4 h-4"
            />
            <span className="text-sm text-gray-800">Any Full Member of this workspace</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="purchaseRole"
              checked={purchaseRole === 'owners'}
              onChange={() => setPurchaseRole('owners')}
              className="accent-blue-600 w-4 h-4"
            />
            <span className="text-sm text-gray-800">Only Workspace Owners</span>
          </label>
        </div>

        {/* Free trial enrollment */}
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

        <button className="px-4 py-2 bg-[#1a7a4a] hover:bg-[#166040] text-white text-sm font-semibold rounded transition-colors">
          Save Settings
        </button>
      </section>
    </div>
  );
}
