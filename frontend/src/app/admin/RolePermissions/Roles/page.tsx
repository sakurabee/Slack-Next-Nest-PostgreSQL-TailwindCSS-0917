'use client'

import { useState } from "react"
import { useAuth } from '@/hooks/useAuth';

import { AdminHeader } from "@/components/ui/Admin/Element/AdminHeader"
import { SplitTable } from "@/components/ui/Admin/Element/SplitTable"
import { TableSearch } from "@/components/ui/Admin/Element/TableSearch"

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
      type: "Legacy",
      name: "Channel Email Admin",
      description: "Create and manage channel email addresses",
    },
    {
      type: "System",
      name: "Salesforce Admin",
      description: "Manages connections to Salesforce orgs",
    },
    {
      type: "Workflow Admin",
      name: "System",
      description: "Can view and manage published workflows in the admin dashboard",
    },
  ];

  return (
    <>
      <div className="w-full bg-white">
        <AdminHeader title="Roles" buttonShow={false}
          description="You can assign roles to members who need additional permissions, like taking administrative actions or viewing dashboards." />
      </div>
      <TableSearch memberCount={3} label="role" />
      <div className="bg-white px-8">
        <SplitTable
          data={users}
          leftColumn={{
            key: "name",
            title: "Name",
          }}
          columns={[
            { key: "type", title: "Type" },
            { key: "description", title: "Description" },
          ]}
        />
      </div>
    </>
  )
}