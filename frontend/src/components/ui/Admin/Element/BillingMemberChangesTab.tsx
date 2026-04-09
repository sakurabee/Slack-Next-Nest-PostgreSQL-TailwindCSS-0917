'use client';

import { useAuth } from '@/hooks/useAuth';

type MemberChange = {
  id: string;
  date: string;
  username: string;
  avatar: string | null;
  action: string;
  accountType: string;
};

export function BillingMemberChangesTab() {
  const { user } = useAuth();

  // Seed with the current user's join event
  const changes: MemberChange[] = [
    {
      id: '1',
      date: 'April 8, 2026',
      username: user?.name || 'mishabonk0206',
      avatar: "/apple.png",
      action: 'joined the workspace',
      accountType: 'regular account',
    },
  ];

  return (
    <div className="space-y-4 py-2">
      {/* Description */}
      <p className="text-sm text-gray-800 leading-relaxed">
        This page lists each change in your workspace that affects your account billing (for
        example, adding a member, or noting that a member has become inactive). It does not show
        non-billable changes, like adding bots. For more information visit our{' '}
        <a href="#" className="text-blue-600 hover:underline">
          Guide to billing at Slack
        </a>
        .
      </p>

      {/* Change rows */}
      <div className="divide-y divide-gray-200 border-t border-gray-200">
        {changes.map((c) => (
          <div key={c.id} className="flex items-start gap-8 py-4">
            {/* Date */}
            <span className="text-sm font-bold text-gray-900 whitespace-nowrap w-36 shrink-0">
              {c.date}
            </span>

            {/* Event */}
            <div className="flex items-start gap-2">
              {/* Avatar */}
              <div className="w-7 h-7 rounded overflow-hidden bg-gray-300 shrink-0 mt-0.5">
                {c.avatar ? (
                  <img src={c.avatar} alt={c.username} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs font-bold text-gray-600">
                    {c.username.slice(0, 1).toUpperCase()}
                  </div>
                )}
              </div>
              {/* Text */}
              <p className="text-sm text-gray-800 leading-snug">
                <a href="#" className="text-blue-600 hover:underline font-medium">
                  {c.username}
                </a>{' '}
                {c.action}
                <br />
                <span className="text-gray-600">({c.accountType})</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
