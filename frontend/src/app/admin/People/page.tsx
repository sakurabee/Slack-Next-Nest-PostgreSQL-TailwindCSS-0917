"use client";

import React from 'react'
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader'
import { SplitTable } from '@/components/ui/Admin/Element/SplitTable'
import { TableSearch } from '@/components/ui/Admin/Element/TableSearch'
import { FilterIcon } from 'lucide-react';


export default function PeoplePage() {
  const [tab, setTab] = useState('Members');
  const [search, setSearch] = useState('');
  const { user } = useAuth();

  const members = user
    ? [{ name: user.display_name || user.name || 'User', id: 'U0APJAA9BL0', displayName: user.display_name || '', email: user.email, type: 'Primary Workspace' }]
    : [];

  const filtered = members.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase())
  );
  console.log(members);

  const users = [
    {
      id: "U123",
      name: "John",
      username: "asas",
      email: "john@gmail.com",
      account_type: "Admin",
      billing_status: "Active",
      authentication: "Google",
      expiration_date: "2024-01-01",
      date_joined: "2024-01-01",
    },
  ];

  return (
    <div>
      <div className='px-8 bg-white py-2'>
        <AdminHeader
          title="Manage members"
          buttonLabel="Invite People"
          onButtonClick={() => console.log("Invite clicked")}
          onLinkClick={() => console.log("Link clicked")}
        />
      </div>
      <div className="px-8 py-1">
        <TableSearch
          memberCount={members.length}
          label='member'
          linkLabel='Export full member list'
          filterIcon='Filter'
          filterLabel='Filter'
        />
      </div>
      <div className='w-full h-full px-14 bg-white'>
        <SplitTable
          data={users}
          leftColumn={{
            key: "name",
            title: "Full name",
          }}
          columns={[
            { key: "id", title: "Member ID" },
            { key: "username", title: "Display name" },
            { key: "email", title: "Email address" },
            { key: "account_type", title: "Account type" },
            { key: "billing_status", title: "Billing Status" },
            { key: "authentication", title: "Authentication" },
            { key: "expiration_date", title: "Expiration Date" },
            { key: "date_joined", title: "Date Joined" },
          ]}
        />

      </div>
    </div>
  );
}