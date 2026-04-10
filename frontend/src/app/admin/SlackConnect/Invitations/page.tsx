'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader';
import { NoData } from '@/components/ui/Admin/Element/NoData';

type TabType =
  | 'Channel invitations'
  | 'Sent invitations'
  | 'Open requests';

const TABS: TabType[] = [
  'Channel invitations',
  'Sent invitations',
  'Open requests',
];

type TabConfig = {
  countText: string;
  emptyTitle: string;
  emptyDesc: string;
  columns: string[];
};

const TAB_CONFIG: Record<TabType, TabConfig> = {
  'Channel invitations': {
    countText: '0 invitations',
    emptyTitle: 'No Slack Connect invitations yet',
    emptyDesc:
      "When a member sends or receives a Slack Connect invitation, you'll see it here.",
    columns: [
      'Channel name ↕',
      'Overall status',
      'External organization ↕',
      'Your member ↕',
      'Channel invitation...',
      'External person',
      'Permissions granted',
    ],
  },

  'Sent invitations': {
    countText: '0 sent invitations to review',
    emptyTitle: 'No sent invitations at the moment',
    emptyDesc:
      'When a member sends a Slack Connect invitation, you’ll see it here.',
    columns: [
      'Send by ↕',
      'Channel name ↕',
      'Away team permissions',
      'Other organizations in channel',
      'Invitation type',
      'Sent to',
      'Number of accepted invites',
    ],
  },

  'Open requests': {
    countText: '0 requests to review',
    emptyTitle: 'No open requests at the moment',
    emptyDesc:
      'When a member receives or sends a Slack Connect invitation that needs review, you’ll see it here.',
    columns: [
      'Channel name ↕',
      'External organization ↕',
      'Your member ↕',
      'Channel invitation…',
      'External person ↕',
      'Permissions granted',
      'Other organizations in channel',
    ],
  },
};

export default function SlackConnectInvitationsPage() {
  const [tab, setTab] = useState<TabType>('Channel invitations');

  const config = TAB_CONFIG[tab];

  return (
    <div>
      <div className='p-4 bg-white'>
        <AdminHeader title='Invitations' description='Manage and review Slack Connect invitation requests from members of your workspace.' buttonShow={false} bgColor='bg-white'/>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b px-10 bg-white border-gray-200">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-1 pt-5 mr-6 text-[12px] cursor-pointer font-bold border-b-2 transition-colors
              ${
                tab === t
                  ? 'border-[#1264A3]'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between bg-gray-100 px-10 py-1">
        <span className="text-sm text-gray-800">{config.countText}</span>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-800 hover:bg-gray-50">
            Filter <SlidersHorizontal size={15} />
          </button>

          <div className="relative  ">
            <Search
              size={10}
              className="absolute left-2.5 top-1/2 -translate-y-1/2"
            />
            <input
              placeholder="Search by channel name, etc."
              className="pl-7 py-0.75 border border-gray-400 rounded-md text-[13px] bg-white w-52 focus:outline-4 focus:border-[#1264a3] focus:outline-[#b7d0e3]"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border-b pl-10 border-white overflow-hidden">
        <table className="w-full text-sm h-[77vh]">
          <thead className="border-b border-gray-200">
            <tr>
              {config.columns.map((col, index) => (
                <th
                  key={index}
                  className="text-left pl-4 py-2 font-bold text-gray-800 text-[13px]"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            <tr>
              <td colSpan={7}>
                <NoData img_url='/images/admin/invitations.svg' emptyTitle={config.emptyTitle} emptyDesc={config.emptyDesc}/>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}