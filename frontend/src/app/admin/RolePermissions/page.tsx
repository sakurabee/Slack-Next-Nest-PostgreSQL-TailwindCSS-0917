'use client';

import { useState } from 'react';
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader'
import { TableSearch } from '@/components/ui/Admin/Element/TableSearch';
import { SplitTable } from '@/components/ui/Admin/Element/SplitTable';

const users = [
  {
    permissions: "Add and edit custom emoji",
    col_1: 'false',
    col_2: 'false',
    col_3: 'true',
    col_4: 'true',
    col_5: 'true',
    col_6: 'true',
  },
  {
    permissions: "Add and edit custom emoji",
    col_1: 'false',
    col_2: 'false',
    col_3: 'true',
    col_4: 'true',
    col_5: 'true',
    col_6: 'true',
  },
  {
    permissions: "Add and edit custom emoji",
    col_1: 'false',
    col_2: 'false',
    col_3: 'true',
    col_4: 'true',
    col_5: 'true',
    col_6: 'true',
  },
];

export default function RolePermissionsPage() {

  return (
    <div>
      <div className="bg-white p-3 w-full">
        <AdminHeader title='Account Types' description='Below you can seet the permissions for each of the basic Slack account types.'
          bgColor='bg-white' linkText='Learn more'  buttonShow={false}/>

      </div>
      <TableSearch memberCount={27} label='permission' />
      <div className='w-full h-full bg-white px-8'>
        <SplitTable
          data={users}
          leftColumn={{
            key: "permissions",
            title: "Permissions",
          }}
          columns={[
            { key: "col_1", title: "Single-Channel Guest" },
            { key: "col_2", title: "Multi-Channel Guest" },
            { key: "col_3", title: "Member" },
            { key: "col_4", title: "Workspace Admin" },
            { key: "col_5", title: "Workspace Owner" },
            { key: "col_6", title: "Workspace Primary Owner" },
          ]}
        />

      </div>
    </div>
  );
}
