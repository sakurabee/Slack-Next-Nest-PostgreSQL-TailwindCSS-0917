'use client';

import { useState } from 'react';
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader'
import { TableSearch } from '@/components/ui/Admin/Element/TableSearch';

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

export default function RolePermissionsPage() {

  return (
    <div>
      <div className="bg-white p-3 w-full">
        <AdminHeader title='Account Types' description='Below you can seet the permissions for each of the basic Slack account types.'
          bgColor='bg-white' linkText='Learn more' />

      </div>
      <TableSearch memberCount={27} label='permission' />
      <div className='w-full h-full bg-white'>

      </div>
    </div>
  );
}
