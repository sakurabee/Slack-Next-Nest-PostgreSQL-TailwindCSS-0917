'use client';

import { useAuth } from '@/hooks/useAuth';
import { UserAvatar, InfoRow } from './AdminUI';

export function AboutOverviewTab() {
  const { user } = useAuth();
  const workspaceName = user?.display_name || user?.name || 'JP';
  const workspaceUrl  = `${workspaceName.toLowerCase().replace(/\s+/g, '-')}-bhh8884.slack.com`;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4 pb-4">
        <UserAvatar name={workspaceName} size={72} />
        <div>
          <p className="text-lg font-bold text-gray-900">{workspaceName}</p>
          <a href="#" className="text-sm text-blue-600 hover:underline">{workspaceUrl}</a>
        </div>
      </div>

      <hr className="border-gray-200" />

      <div>
        <InfoRow label="Plan type">Free</InfoRow>
        <InfoRow label="Date created">April 8th, 2026</InfoRow>
        <InfoRow label="Terms of Service">
          <a href="#" className="text-blue-600 hover:underline">Review</a>
        </InfoRow>
      </div>
    </div>
  );
}
