'use client';

import { useAuth } from '@/hooks/useAuth';
import { UserAvatar } from './AdminUI';
import type { MemberChange } from '../../../../types/billing.types';
import { resolveMediaUrl } from '@/lib/utils';

export function BillingMemberChangesTab() {
  const { user } = useAuth();

  const changes: MemberChange[] = [
    {
      id: '1',
      date: 'April 8, 2026',
      username: user?.name   || '',
      avatar:   resolveMediaUrl(user?.avatar) || null,
      action:      'joined the workspace',
      accountType: 'regular account',
    },
  ];

  return (
    <div className="space-y-4 py-2">
      <p className="text-sm text-gray-800 leading-relaxed">
        This page lists each change in your workspace that affects your account billing (for example,
        adding a member, or noting that a member has become inactive). It does not show non-billable
        changes, like adding bots. For more information visit our{' '}
        <a href="#" className="text-blue-600 hover:underline">Guide to billing at Slack</a>.
      </p>

      <div className="divide-y divide-gray-200 border-t border-gray-200">
        {changes.map((c) => (
          <div key={c.id} className="flex items-start gap-8 py-4">
            <span className="text-sm font-bold text-gray-900 whitespace-nowrap w-36 shrink-0">
              {c.date}
            </span>
            <div className="flex items-start gap-2">
              <UserAvatar src={c.avatar} name={c.username} size={28} />
              <p className="text-sm text-gray-800 leading-snug">
                <a href="#" className="text-blue-600 hover:underline font-medium">{c.username}</a>{' '}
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
