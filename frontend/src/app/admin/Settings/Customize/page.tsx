'use client';

import { useState } from 'react';
import { CustomizeTabs } from '@/components/ui/Admin/Element/CustomizeTabs';
import { EmojiTab } from '@/components/ui/Admin/Element/EmojiTab';
import { PlaceholderTab } from '@/components/ui/Admin/Element/PlaceholderTab';
import { AutomatedMessagesTab } from '@/components/ui/Admin/Element/AutomatedMessagesTab';
import { WorkspaceIconTab } from '@/components/ui/Admin/Element/WorkspaceIconTab';
import { StatusesTab } from '@/components/ui/Admin/Element/StatusesTab';
import { ChannelPrefixesTab } from '@/components/ui/Admin/Element/ChannelPrefixesTab';

const TABS = [
  { label: 'Emoji', value: 'emoji' },
  { label: 'Automated Messages', value: 'automated' },
  { label: 'Workspace Icon', value: 'icon' },
  { label: 'Statuses', value: 'statuses' },
  { label: 'Channel Prefixes', value: 'prefixes' },
];

export default function CustomizePage() {
  const [tab, setTab] = useState('emoji');

  return (
    <div className="px-8 py-6 max-w-4xl">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Customize Your Workspace</h1>
      <p className="text-sm text-gray-600 mb-6">
        Use these settings to make Slack your own. Let your imagination run wild and free! As an
        admin, you can prevent members from editing these on the{' '}
        <a href="/admin/Settings/Perimissions" className="text-blue-600 hover:underline">
          Permissions page
        </a>
        .
      </p>

      <CustomizeTabs tabs={TABS} active={tab} onChange={setTab}>
        {tab === 'emoji' && <EmojiTab />}
        {tab === 'automated' && <AutomatedMessagesTab />}
        {tab === 'icon' && <WorkspaceIconTab />}
        {tab === 'statuses' && <StatusesTab />}
        {tab === 'prefixes' && <ChannelPrefixesTab />}
      </CustomizeTabs>
    </div>
  );
}
