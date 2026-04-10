'use client';

import { InviteTabs } from "@/components/ui/Admin/Element/InviteTabs";


export default function ImportExportPage() {
  return (
    <div className="flex justify-center">
      <div className="px-8 py-8 max-w-3xl align-center">

        <h1 className="text-4xl font-bold text-gray-900 mb-2"><img src="/import.png" className="inline" alt="import" width={50} height={40} />Import data</h1>
        <p className="text-sm text-gray-500">
          You can import data from other services or Slack workspaces into tiger. To begin your import, select a service from the options below.
        </p>
        <p className="text-sm text-gray-500 mb-8">
          You will be guided through a series of steps to import your data. You’ll be able to choose which messages, files, and accounts to import before history is added to tiger. See our help article for details.
        </p>

        <div className="flex gap-1 mt-4 mb-2">
          <InviteTabs tabs={[
            { label: "import", value: "import" },
            { label: "export", value: "export" },
          ]}
            defaultValue="import"
            searchPlaceholder="Search import invitations by email" />
        </div>
      </div>
    </div>
  );
}
