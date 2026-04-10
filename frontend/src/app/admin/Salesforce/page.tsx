'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader';

type TabType = 'Needs Review';

const TABS: TabType[] = ['Needs Review'];

type TabConfig = {
  countText: string;
  emptyTitle: string;
  emptyDesc: string;
  emptyDesc1: string;
  columns: string[];
};

const TAB_CONFIG: Record<TabType, TabConfig> = {
  'Needs Review': {
    countText: '0 organizations',
    emptyTitle: 'Connect Slack with Salesforce orgs',
    emptyDesc:
      "When you connect Slack to Salesforce your team can view, edit and get notified about Salesforce records — right in Slack.",
    emptyDesc1:
      "Start by submitting a connection request to your Salesforce admin.",
    columns: [
      'Salesforce orgs ↕',
      'Connection status ↕',
      'URL ↕',
      'Envoronment ↕',
      'Automatic user account mapping ↕',
      'Channel configs ↕',
      '1... ↕',
    ],
  },
};

export default function SalesforceOrgsPage() {
  const [tab, setTab] = useState<TabType>('Needs Review');

  const config = TAB_CONFIG[tab];

  return (
    <div>
      <div className='relative px-4 py-4 bg-white'>
        <AdminHeader title='Salesforce organizations' linkText='' description='Manage and monitor Salesforce orgs connected to Slack' bgColor='bg-white' buttonShow={false}/>
        <button className='absolute top-8 right-10 min-w-45 h-9 px-1 py-1 border border-gray-400 hover:bg-gray-100 rounded-lg cursor-pointer font-bold text-[14px]'>
          Connect Salesforce Org
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between bg-gray-100 px-10 py-1.75">
        <span className="text-sm text-gray-800">{config.countText}</span>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={10} className="absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              placeholder="Filter by name"
              className="pl-7 py-0.75 border border-gray-400 rounded-md text-[14px] bg-white w-52 focus:outline-4 focus:border-[#1264a3] focus:outline-[#b7d0e3]"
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
                  <p className="font-semibold text-gray-900 mb-1 text-[18px]">
                    {config.emptyTitle}
                  </p>

                  <p className="text-[15px] text-black opacity-90 max-w-110">
                    {config.emptyDesc}
                  </p>
                  <p className="text-[15px] text-black opacity-90 max-w-105 my-5">
                    {config.emptyDesc1}
                  </p>
                  <button className='h-9 px-3 py-1 border border-gray-400 hover:bg-gray-100 rounded-lg cursor-pointer font-bold text-[15px]'>
                    Get Started
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}