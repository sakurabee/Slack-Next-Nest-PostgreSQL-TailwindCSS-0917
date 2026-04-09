'use client'

import { useState } from "react"
import { useAuth } from '@/hooks/useAuth';

import { AdminHeader } from "@/components/ui/Admin/Element/AdminHeader"
import { SplitTable } from "@/components/ui/Admin/Element/SplitTable"
import { TableSearch } from "@/components/ui/Admin/Element/TableSearch"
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

export default function Roles() {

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
        },
        {
          id: "UOARDBF123A",
          email: "alice@gmail.com",
        },
        {
          id: "UOARDBF456B",
          email: "bob@gmail.com",
        },
      ],
    };
    return (
      <>
        <div className="w-full bg-white">
          <AdminHeader title="Roles" description="You can assign roles to members who need additional permissions, like taking administrative actions or viewing dashboards." />
        </div>
        <TableSearch memberCount={3} label="role" />
        <div>
          <SplitTable data={tableData}/>
        </div>
      </>
    )
  }