'use client';

import { useState } from 'react';
import { Info } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { AdminTabShell, InfoRow, UserAvatar } from '@/components/ui/Admin/Element/AdminUI';
import { ABOUT_TABS } from '@/components/ui/Admin/Element/about.constants';
import type { AboutTab } from '@/components/ui/Admin/Element/about.types';

// ── Overview tab ──────────────────────────────────────────────────────────────
function OverviewTab() {
  const { user } = useAuth();
  const workspaceName = user?.display_name || user?.name || 'JP';
  const workspaceUrl  = `${workspaceName.toLowerCase().replace(/\s+/g, '-')}-bhh8884.slack.com`;

  return (
    <div className="space-y-4">
      {/* Workspace identity */}
      <div className="flex items-center gap-4 pb-4">
        <UserAvatar name={workspaceName} size={72} />
        <div>
          <p className="text-lg font-bold text-gray-900">{workspaceName}</p>
          <a href="#" className="text-sm text-blue-600 hover:underline">{workspaceUrl}</a>
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Info rows */}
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

// ── Placeholder tabs ──────────────────────────────────────────────────────────
function PlaceholderTab({ label }: { label: string }) {
  return (
    <div className="py-16 text-center text-sm text-gray-400">{label} coming soon.</div>
  );
}

// ── Tab content map ───────────────────────────────────────────────────────────
const TAB_CONTENT: Record<AboutTab, React.ReactNode> = {
  overview:  <OverviewTab />,
  admins:    <PlaceholderTab label="Admins & Owners" />,
  retention: <PlaceholderTab label="Retention & Exports" />,
};

// ── Page ──────────────────────────────────────────────────────────────────────
export default function AboutWorkspacePage() {
  const [tab, setTab] = useState<AboutTab>('overview');

  return (
    <div className="px-8 py-6 max-w-3xl">
      <div className="flex items-center gap-2 mb-4">
        <Info size={20} className="text-gray-500" />
        <h1 className="text-2xl font-bold text-gray-900">About This Workspace</h1>
      </div>

      <AdminTabShell tabs={ABOUT_TABS} active={tab} onChange={(v) => setTab(v as AboutTab)}>
        {TAB_CONTENT[tab]}
      </AdminTabShell>
    </div>
  );
}
