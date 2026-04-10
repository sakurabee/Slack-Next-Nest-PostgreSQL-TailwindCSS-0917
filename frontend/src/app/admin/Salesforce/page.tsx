'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader';
import { NoData } from '@/components/ui/Admin/Element/NoData';
import { TableSearch } from '@/components/ui/Admin/Element/TableSearch';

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
    countText: 'organization',
    emptyTitle: 'Connect Slack with Salesforce orgs',
    emptyDesc:
      "When you connect Slack to Salesforce your team can view, edit and get notified about Salesforce records — right in Slack.",
    emptyDesc1:
      "Start by submitting a connection request to your Salesforce admin.",
    columns: [
      'Salesforce orgs ↕',
      'Connection status',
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
      <div className='px-4'>
        <TableSearch label={config.countText} searchPlaceholder='Filter by name'/>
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
                <NoData imgShow={false} img_url='' emptyTitle={config.emptyTitle} emptyDesc={config.emptyDesc} emptyDesc1={config.emptyDesc1} emptyButton='Get started'/>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}