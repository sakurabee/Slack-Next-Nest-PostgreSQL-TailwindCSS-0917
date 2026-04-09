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

  const users = [
    {
      id: "U123",
      name: "John",
      email: "john@gmail.com",
      role: "Admin",
      status: "Active",
      auth: "Google",
      joined: "2024-01-01",
    },
  ];

  return (
    <>
      <div className="w-full bg-white">
        <AdminHeader title="Roles" description="You can assign roles to members who need additional permissions, like taking administrative actions or viewing dashboards." />
      </div>
      <TableSearch memberCount={3} label="role" />
      <div>
        <SplitTable
          data={users}
          leftColumn={{
            key: "name",
            title: "Full name",
          }}
          columns={[
            { key: "id", title: "Member ID" },
            { key: "email", title: "Email" },
            { key: "role", title: "Role" },
            { key: "status", title: "Status" },
            { key: "auth", title: "Auth" },
            { key: "joined", title: "Joined" },
          ]}
        />
      </div>
    </>
  )
}