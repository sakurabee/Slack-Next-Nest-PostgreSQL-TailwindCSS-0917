'use client';

import { AdminHeader } from "@/components/ui/Admin/Element/AdminHeader";

export default function SlackConnectConnectionsPage() {
  return (
    <div>
      <div className='flex justify-between px-6 pt-6 pb-10 '>
          <h1 className="text-3xl font-bold text-gray-900">Connections</h1>
      </div>

      <div className="flex flex-col items-center justify-center py-14 text-center">
        <img src="/images/admin/connections.png" alt="" className="w-36 h-42 pb-5"/>

        <p className="text-sm text-black opacity-90 max-w-110 mb-6">
          When you work with other organizations in channels or DMs, those organizations will appear here.
        </p>

        <button className="px-3 py-1.5 border border-gray-300 cursor-pointer text-[15px] rounded-md text-black opacity-90 font-bold hover:bg-gray-100">
          Share Channel
        </button>

        <a href="#" className="mt-3 text-sm text-[#1264B6] hover:underline">
          Learn more about Slack Connect
        </a>
      </div>
    </div>
  );
}
