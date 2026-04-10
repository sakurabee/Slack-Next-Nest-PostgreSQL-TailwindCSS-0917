'use client';

import { useState } from 'react';
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader'
import { TableSearch } from '@/components/ui/Admin/Element/TableSearch';
import { SplitTable } from '@/components/ui/Admin/Element/SplitTable';

const roles = [
  { name: 'Workspace Owner', desc: 'Full control over the workspace, billing, and all settings.', count: 1 },
  { name: 'Workspace Admin', desc: 'Can manage members, channels, and most workspace settings.', count: 0 },
  { name: 'Member', desc: 'Standard access to channels and messaging.', count: 1 },
  { name: 'Guest', desc: 'Limited access to specific channels only.', count: 0 },
];

const permissions = [
  { label: 'Invite members', owner: true, admin: true, member: false },
  { label: 'Create public channels', owner: true, admin: true, member: true },
  { label: 'Create private channels', owner: true, admin: true, member: true },
  { label: 'Delete messages', owner: true, admin: true, member: false },
  { label: 'Manage apps', owner: true, admin: true, member: false },
  { label: 'Export data', owner: true, admin: false, member: false },
];

const users = [
  {
    type: "4",
    name: "AI",
    description: "Features in Slack that use generative AI",
  }
];

export default function FeatureAccess() {

  return (
    <div>
      <div className="bg-white p-3 w-full">
        <AdminHeader title='Feature Access' description='Manage who in your organization has access to specific features.'
          bgColor='bg-white' linkText='Learn more'  buttonShow={false}/>

      </div>
      <TableSearch memberCount={1} label='feature' />
      <div className="bg-white px-8">
        <SplitTable
          data={users}
          leftColumn={{
            key: "name",
            title: "Name",
          }}
          columns={[
            { key: "feature", title: "Feature" },
            { key: "description", title: "Description" },
          ]}
        />
      </div>
    </div>
  );
}
