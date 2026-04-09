'use client';

import { useState } from 'react';
import { CustomizeTabs }        from '@/components/ui/Admin/Element/CustomizeTabs';
import { CustomizeEmojiTab }             from '@/components/ui/Admin/Element/CustomizeEmojiTab';
import { CustomizeAutomatedMessagesTab } from '@/components/ui/Admin/Element/CustomizeAutomatedMessagesTab';
import { CustomizeWorkspaceIconTab }     from '@/components/ui/Admin/Element/CustomizeWorkspaceIconTab';
import { CustomizeStatusesTab }          from '@/components/ui/Admin/Element/CustomizeStatusesTab';
import { CustomizeChannelPrefixesTab }   from '@/components/ui/Admin/Element/CustomizeChannelPrefixesTab';
import { CUSTOMIZE_TABS }       from '@/temp/customizeConstants';
import type { CustomizeTab }    from '@/types/customizeTypes';

// Tab → component map — adding a new tab is one entry here + one in CUSTOMIZE_TABS
const TAB_CONTENT: Record<CustomizeTab, React.ReactNode> = {
  emoji:     <CustomizeEmojiTab />,
  automated: <CustomizeAutomatedMessagesTab />,
  icon:      <CustomizeWorkspaceIconTab />,
  statuses:  <CustomizeStatusesTab />,
  prefixes:  <CustomizeChannelPrefixesTab />,
};

export default function CustomizePage() {
  const [tab, setTab] = useState<CustomizeTab>('emoji');

  return (
    <div className="px-8 py-6 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Customize Your Workspace</h1>
      <p className="text-sm text-gray-600 mb-6">
        Use these settings to make Slack your own. Let your imagination run wild and free! As an
        admin, you can prevent members from editing these on the{' '}
        <a href="/admin/Settings/Perimissions" className="text-blue-600 hover:underline">
          Permissions page
        </a>
        .
      </p>

      <CustomizeTabs tabs={CUSTOMIZE_TABS} active={tab} onChange={setTab}>
        {TAB_CONTENT[tab]}
      </CustomizeTabs>
    </div>
  );
}
