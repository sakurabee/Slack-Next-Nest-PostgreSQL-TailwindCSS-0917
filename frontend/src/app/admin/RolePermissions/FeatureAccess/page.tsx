'use client';

import { useState } from 'react';
import { AdminHeader } from '@/components/Layout/admin/adminHeader'
import { TableSearch } from '@/components/ui/Admin/Element/TableSearch';
import { SplitTable } from '@/components/ui/Admin/Element/SplitTable';

const feature = [
  {
    feature: "4",
    name: "AI",
    description: "Features in Slack that use generative AI",
  }
];

export default function FeatureAccess() {

  return (
    <div>
      <div className="bg-white p-3 w-full">
        <AdminHeader title='Feature Access' description='Manage who in your organization has access to specific features.'
          bgColor='bg-white' linkText='Learn more' buttonShow={false} />

      </div>
      <TableSearch memberCount={1} label='feature' />
      <div className="bg-white px-8">
        <SplitTable
          data={feature}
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
