"use client";

import React from 'react'
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader'
import { SplitTable } from '@/components/ui/Admin/Element/SplitTable'
import { TableSearch } from '@/components/ui/Admin/Element/TableSearch'
import { FilterIcon } from 'lucide-react';

type TableData = {
  left: { id: string; name: string }[];
  right: {
    id: string;
    email: string;
    role: string;
    status: string;
    auth: string;
    joined: string;
  }[];
};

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


  const tableData = {
    left: [
      { id: "1", name: "jeans.torre14" },
      { id: "2", name: "alice.dev" },
      { id: "3", name: "bob.smith" },
    ],
    right: [
      {
        id: "UOARDBF795Z",
        email: "jeans.torre14@gmail.com",
        role: "Primary Workspace Owner",
        status: "Active",
        auth: "Default",
        joined: "2024-01-01",
      },
      {
        id: "UOARDBF123A",
        email: "alice@gmail.com",
        role: "Member",
        status: "Active",
        auth: "Google",
        joined: "2024-02-10",
      },
      {
        id: "UOARDBF456B",
        email: "bob@gmail.com",
        role: "Admin",
        status: "Inactive",
        auth: "Default",
        joined: "2024-03-05",
      },
    ],
  };

  return (
    <>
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
      <div className='px-10 bg-white'>
        <SplitTable data={tableData} />

      </div>
    </>
  );
}