'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader';
import { NoData } from '@/components/ui/Admin/Element/NoData';
import { TableSearch } from '@/components/ui/Admin/Element/TableSearch';

type TabType = 'Needs Review' | 'Active Agents';

const TABS: TabType[] = ['Needs Review', 'Active Agents'];

type TabConfig = {
  countText: string;
  emptyTitle: string;
  emptyDesc: string;
  img_url: string;
  columns: string[];
};

const TAB_CONFIG: Record<TabType, TabConfig> = {
  'Needs Review': {
    countText: 'request',
    emptyTitle: 'No requested agents',
    emptyDesc:
      "When members submit requests to install agents to your organization, you’ll see them here.",
    img_url: "/images/admin/needsReview.png",
    columns: [
      'Name ↕',
      'Status',
      'Built By',
      'Email',
      'Salesforce Org',
    ],
  },

  'Active Agents': {
    countText: 'active agent',
    emptyTitle: 'No active agents',
    emptyDesc:
      'Once you’ve installed agents, they’ll be listed here.',
    img_url: "/images/admin/activeAgents.svg",
    columns: [
      'Name ↕',
      'Built By',
      'Email',
      'Salesforce Org',
    ],
  },
};

export default function AgentforcePage() {
  const [tab, setTab] = useState<TabType>('Needs Review');

  const config = TAB_CONFIG[tab];

  return (
    <div>
      <div className='bg-white p-4'>
        <AdminHeader title='Agentforce' description='Manage your organization’s Agentforce. View agent requests, install agents for your organization,
          add agents to workspaces for use, and manage installed agents.' linkText='Learn how to set up Agentforce.' buttonShow={false} bgColor='bg-white' />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b px-10 bg-white border-gray-200">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-2 pt-5 mr-6 text-[12px] cursor-pointer font-bold border-b-2 transition-colors
              ${tab === t
                ? 'border-[#1264A3]'
                : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className='px-4'>
        <TableSearch label={config.countText} searchPlaceholder='Search agents...'/>
      </div>
      {/* Table */}
      <div className="bg-white border-b pl-10 border-white overflow-hidden">
        <table className="w-full text-sm h-[72vh]">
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
              <td colSpan={config.columns.length}>
                <NoData img_url={config.img_url} emptyTitle={config.emptyTitle} emptyDesc={config.emptyDesc} emptyLink='Learn how to set up Agentforce'/>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}