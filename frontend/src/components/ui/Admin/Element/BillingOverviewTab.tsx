'use client';

import { Check } from 'lucide-react';
import { PRO_FEATURES } from '../../../../temp/billingConstants';
import { GreenButton, Divider } from './BillingUI';

function AiIcon() {
  return <span className="text-purple-500 font-bold text-sm leading-none select-none">✦</span>;
}

export function BillingOverviewTab() {
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-xl font-bold text-gray-900 mt-6 mb-4 text-center">
        Your workspace is on the Free plan.
      </h2>

      <GreenButton className="px-8 py-2.5 rounded-full mb-6">Upgrade To Pro</GreenButton>

      <div className="w-full max-w-xs mb-2">
        <p className="text-sm font-bold text-gray-900 mb-3">With Slack Pro, your team gets:</p>
        <ul className="space-y-2">
          {PRO_FEATURES.map((f) => (
            <li key={f.text} className="flex items-start gap-2 text-sm text-gray-800">
              <span className="mt-0.5 shrink-0">
                {f.icon === 'check' ? (
                  <Check size={15} className="text-[#1a7a4a]" strokeWidth={3} />
                ) : (
                  <AiIcon />
                )}
              </span>
              {f.text}
            </li>
          ))}
        </ul>
        <p className="text-xs text-gray-500 mt-3 leading-relaxed">
          *On the free plan, messages and files are deleted after one year. Upgrading allows you to
          save all messages and files, but content deleted prior to upgrading can&apos;t be restored.
        </p>
      </div>

      <Divider />

      {/* Business+ upsell */}
      <div className="flex items-center justify-between w-full px-4 my-5 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 shrink-0">
            <img src="/setting_billing.svg" alt="Business+" className="w-full h-full object-contain" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">Level up with the Business+ plan</p>
            <p className="text-sm text-gray-600 leading-snug">
              Scale your business, increase productivity, and keep your teams connected
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <GreenButton variant="outline">Learn More</GreenButton>
          <GreenButton>Upgrade</GreenButton>
        </div>
      </div>

      <Divider />

      <div className="text-center space-y-1 my-5">
        <p className="text-sm text-gray-700">Are you a 501(c)(3) organization or tax-exempt charity?</p>
        <p className="text-sm text-gray-700">
          Visit our{' '}
          <a href="#" className="text-blue-600 hover:underline">Help Center</a>{' '}
          to see if you qualify for a discounted plan.
        </p>
        <p className="text-sm text-gray-700">
          Have a promo code?{' '}
          <a href="#" className="text-blue-600 hover:underline">Enter it here</a>
        </p>
      </div>
    </div>
  );
}
