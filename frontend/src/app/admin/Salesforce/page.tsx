// 'use client';

// import { Search } from 'lucide-react';

// export default function SalesforceOrgsPage() {
//   return (
//     <div className="px-8 py-8">
//       <div className="flex items-center justify-between mb-1">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Salesforce organizations</h1>
//           <p className="text-sm text-gray-500 mt-1">Manage and monitor Salesforce orgs connected to Slack</p>
//         </div>
//         <button className="px-4 py-2 border border-gray-300 text-sm rounded-md font-medium text-gray-700 hover:bg-gray-50">
//           Connect Salesforce Org
//         </button>
//       </div>

//       {/* Toolbar */}
//       <div className="flex items-center justify-between mt-6 mb-3">
//         <span className="text-sm text-gray-500">0 organizations</span>
//         <div className="relative">
//           <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
//           <input
//             placeholder="Filter by name"
//             className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-52 focus:outline-none focus:ring-1 focus:ring-green-600"
//           />
//         </div>
//       </div>

//       <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-white border-b border-gray-200">
//             <tr>
//               <th className="text-left px-4 py-3 font-medium text-gray-600">Salesforce orgs ↕</th>
//               <th className="text-left px-4 py-3 font-medium text-gray-600">Connection status ↕</th>
//               <th className="text-left px-4 py-3 font-medium text-gray-600">URL ↕</th>
//               <th className="text-left px-4 py-3 font-medium text-gray-600">Environment ↕</th>
//               <th className="text-left px-4 py-3 font-medium text-gray-600">Automatic use</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td colSpan={5}>
//                 <div className="flex flex-col items-center justify-center py-16 text-center">
//                   <p className="font-semibold text-gray-900 mb-2">Connect Slack with Salesforce orgs</p>
//                   <p className="text-sm text-gray-500 max-w-sm mb-1">
//                     When you connect Slack to Salesforce your team can view, edit and get notified about Salesforce records — right in Slack.
//                   </p>
//                   <p className="text-sm text-gray-500 mb-6">
//                     Start by submitting a connection request to your Salesforce admin.
//                   </p>
//                   <button className="px-5 py-2 border border-gray-300 text-sm rounded-md font-medium text-gray-700 hover:bg-gray-50">
//                     Get Started
//                   </button>
//                 </div>
//               </td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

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
      <div className='flex justify-between px-6 bg-white pt-6 '>
        <div className="pb-10 ">
          <h1 className="text-3xl font-bold text-gray-900">Salesforce organizations</h1>
          <div className="text-[15px] max-w-160">
            Manage and monitor Salesforce orgs connected to Slack
          </div>
        </div>
        <button className='h-9 px-3 py-1 border border-gray-400 hover:bg-gray-100 rounded-lg cursor-pointer font-bold text-[14px]'>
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