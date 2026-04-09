'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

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
    countText: '0 requests',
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
    countText: '0 active agents',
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
      <div className="px-6 pt-6 pb-10 bg-white">
        <h1 className="text-3xl font-bold text-gray-900">Agentforce</h1>
        <div className="text-[15px] max-w-160">
          Manage your organization’s Agentforce. View agent requests, install agents for your organization,
          add agents to workspaces for use, and manage installed agents.
          <label className="text-[#1264A3] hover:underline cursor-pointer">
            {" "}Learn how to set up Agentforce.
          </label>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b px-6 bg-white border-gray-200">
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

      {/* Toolbar */}
      <div className="flex items-center justify-between bg-gray-100 px-10 py-1.5">
        <span className="text-sm text-gray-800">{config.countText}</span>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={10} className="absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              placeholder="Search agents..."
              className="pl-7 py-0.75 border border-gray-400 rounded-md bg-white text-[13px] w-52 focus:outline-4 focus:border-[#1264a3] focus:outline-[#b7d0e3]"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border-b pl-10 border-white overflow-hidden">
        <table className="w-full text-sm h-[80vh]">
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
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="mb-5">
                    <img
                      src={config.img_url}
                      alt=""
                      className="w-40"
                    />
                  </div>

                  <p className="font-semibold text-gray-900 mb-1 text-[18px]">
                    {config.emptyTitle}
                  </p>

                  <p className="text-sm text-black max-w-85">
                    {config.emptyDesc}
                  </p>
                  <p className='text-[#286696] hover:underline cursor-pointer mt-2'>Learn how to set up Agentforce</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}