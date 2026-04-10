'use client';

import { AdminHeader } from "@/components/ui/Admin/Element/AdminHeader";
import { NoData } from "@/components/ui/Admin/Element/NoData";

export default function SlackConnectConnectionsPage() {
  return (
    <div>
      <div className='flex justify-between px-6 pt-6 pb-10 '>
          <h1 className="text-3xl font-bold text-gray-900">Connections</h1>
      </div>

      <NoData img_url="/images/admin/connections.png" emptyTitle="" emptyDesc="When you work with other organizations in channels or DMs, those organizations will appear here." emptyLink="Learn more about Slack Connect" emptyButton="Share Channel"/>
    </div>
  );
}
