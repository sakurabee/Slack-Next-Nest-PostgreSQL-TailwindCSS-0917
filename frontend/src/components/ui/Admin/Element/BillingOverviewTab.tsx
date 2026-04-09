'use client';

import { Check } from 'lucide-react';

const PRO_FEATURES = [
  { icon: 'check', text: 'Unlimited message and file history*' },
  { icon: 'check', text: 'Securely work with external partners' },
  { icon: 'ai',   text: 'Summarize threads and channels' },
  { icon: 'ai',   text: 'Group meetings with AI notes' },
  { icon: 'ai',   text: 'Unlimited app integrations, including AI assistants' },
];

function AiIcon() {
  return (
    <span className="text-purple-500 font-bold text-sm leading-none select-none">✦</span>
  );
}

export function BillingOverviewTab() {
  return (
    <div className="flex flex-col items-center">
      {/* Plan headline */}
      <h2 className="text-xl font-bold text-gray-900 mt-6 mb-4 text-center">
        Your workspace is on the Free plan.
      </h2>

      {/* Upgrade button */}
      <button className="px-8 py-2.5 bg-[#1a7a4a] hover:bg-[#166040] text-white text-sm font-semibold rounded-full transition-colors mb-6">
        Upgrade To Pro
      </button>

      {/* Feature list */}
      <div className="w-full max-w-xs mb-2">
        <p className="text-sm font-bold text-gray-900 mb-3">With Slack Pro, your team gets:</p>
        <ul className="space-y-2">
          {PRO_FEATURES.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-800">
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
          save all messages and files, but content deleted prior to upgrading can&apos;t be
          restored.
        </p>
      </div>

      {/* Divider */}
      <hr className="w-full border-gray-200 my-5" />

      {/* Business+ upsell row */}
      <div className="flex items-center justify-between w-full px-4 mb-5 gap-4">
        <div className="flex items-center gap-3">
          {/* Rocket illustration placeholder */}
          <div className="w-14 h-14 shrink-0 flex items-center justify-center text-4xl select-none">
            <img src="/setting_billing.svg" alt="" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">Level up with the Business+ plan</p>
            <p className="text-sm text-gray-600 leading-snug">
              Scale your business, increase productivity, and keep your teams connected
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button className="px-4 py-2 text-sm border border-gray-400 bg-white hover:bg-gray-50 text-gray-800 rounded transition-colors font-medium">
            Learn More
          </button>
          <button className="px-4 py-2 text-sm bg-[#1a7a4a] hover:bg-[#166040] text-white rounded transition-colors font-medium">
            Upgrade
          </button>
        </div>
      </div>

      {/* Divider */}
      <hr className="w-full border-gray-200 mb-5" />

      {/* Nonprofit / promo */}
      <div className="text-center space-y-1 mb-6">
        <p className="text-sm text-gray-700">
          Are you a 501(c)(3) organization or tax-exempt charity?
        </p>
        <p className="text-sm text-gray-700">
          Visit our{' '}
          <a href="#" className="text-blue-600 hover:underline">
            Help Center
          </a>{' '}
          to see if you qualify for a discounted plan.
        </p>
        <p className="text-sm text-gray-700">
          Have a promo code?{' '}
          <a href="#" className="text-blue-600 hover:underline">
            Enter it here
          </a>
        </p>
      </div>
    </div>
  );
}
