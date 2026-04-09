'use client';

import { useAuth } from '@/hooks/useAuth';

export function BillingContactsTab() {
  const { user } = useAuth();
  const email = user?.email || 'mishabonk0206@gmail.com';
  const username = user?.name || 'mishabonk0206';
  const avatar = "/apple.png";

  return (
    <div className="space-y-5 py-2">
      {/* Info paragraphs */}
      <div className="space-y-4 text-sm text-gray-800 leading-relaxed">
        <p>
          Billing emails will be sent to <strong>{email}</strong>.
        </p>
        <p>
          <strong>
            You may add additional billing contacts to receive copies of all billing-related emails.
          </strong>{' '}
          Billing contacts may be able to see certain workspace details, including the name and
          email of the Primary Owner and the person who added them as a billing contact.
        </p>
        <p>
          <strong>Note: Only certain Slack users can make billing and payment changes.</strong> For
          the best experience, consider adding the person who will actively manage billing as a
          Workspace Owner so they can make billing changes as needed. Or, ensure they know who to
          reach out to to make changes.
        </p>
      </div>

      <hr className="border-gray-200" />

      {/* Primary owner row */}
      <div className="flex items-center justify-between gap-4 py-1">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-200 shrink-0">
            {avatar ? (
              <img src={avatar} alt={username} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500 font-bold text-lg">
                {username.slice(0, 1).toUpperCase()}
              </div>
            )}
          </div>
          {/* Name + role */}
          <div>
            <p className="text-sm font-bold text-gray-900 flex items-center gap-1">
              You • {username}
              {/* verified badge */}
              <span className="text-blue-500 text-xs">✓</span>
            </p>
            <p className="text-sm text-gray-600">Primary Owner</p>
          </div>
        </div>

        {/* Right: send billing emails info */}
        <div className="text-sm text-gray-500 text-right leading-snug">
          <p>Send billing emails to you at</p>
          <p>{email}</p>
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Add contact row */}
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-1.5 px-4 py-2 border border-gray-400 rounded text-sm font-semibold text-gray-800 bg-white hover:bg-gray-50 transition-colors whitespace-nowrap">
          <span className="text-base leading-none">+</span>
          Add a New Billing Contact
        </button>
        <p className="text-xs text-gray-400 leading-snug">
          Additional billing contacts will be copied on all billing emails.
        </p>
      </div>
    </div>
  );
}
