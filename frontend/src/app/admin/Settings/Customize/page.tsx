'use client';

import { useState } from 'react';
import { AdminHeader } from '@/components/Layout/admin/adminHeader';
import { CustomizeTabs } from '@/components/ui/Admin/Element/CustomizeTabs';
import { CustomizeEmojiTab } from '@/components/ui/Admin/Element/CustomizeEmojiTab';
import { CustomizeAutomatedMessagesTab } from '@/components/ui/Admin/Element/CustomizeAutomatedMessagesTab';
import { CustomizeWorkspaceIconTab } from '@/components/ui/Admin/Element/CustomizeWorkspaceIconTab';
import { CustomizeStatusesTab } from '@/components/ui/Admin/Element/CustomizeStatusesTab';
import { CustomizeChannelPrefixesTab } from '@/components/ui/Admin/Element/CustomizeChannelPrefixesTab';
import { CUSTOMIZE_TABS } from '@/temp/customize.constants';
import type { CustomizeTab } from '@/types/customize.types';

const TAB_CONTENT: Record<CustomizeTab, React.ReactNode> = {
  emoji: <CustomizeEmojiTab />,
  automated: <CustomizeAutomatedMessagesTab />,
  icon: <CustomizeWorkspaceIconTab />,
  statuses: <CustomizeStatusesTab />,
  prefixes: <CustomizeChannelPrefixesTab />,
};

export default function CustomizePage() {
  const [tab, setTab] = useState<CustomizeTab>('emoji');

  return (
    <div className="flex flex-col h-full bg-white  max-w-4xl  mx-auto w-full">
      <AdminHeader
        title="Customize Your Workspace"
        description="Use these settings to make Slack your own."
        linkText="Manage permissions"
        onLinkClick={() => window.location.href = '/admin/Settings/Perimissions'}
        buttonShow={false}
      />
      <div className="px-8 py-6 max-w-4xl mx-auto w-full">
        <CustomizeTabs tabs={CUSTOMIZE_TABS} active={tab} onChange={setTab}>
          {TAB_CONTENT[tab]}
        </CustomizeTabs>
      </div>
    </div>
  );
}
