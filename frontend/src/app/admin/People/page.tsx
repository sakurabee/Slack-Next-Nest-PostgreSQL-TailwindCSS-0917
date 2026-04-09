"use client";

import React from 'react'
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader'
import { InviteTabs } from '@/components/ui/Admin/Element/InviteTabs'
import { SplitTable } from '@/components/ui/Admin/Element/SplitTable'
import { TableSearch } from '@/components/ui/Admin/Element/TableSearch'
import { FiPlus } from "react-icons/fi";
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

const People = () => {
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
    <div className="h-full ">
      {/* Welcome to Slack ! */}
      <AdminHeader
        title="Invite people"
        description="Add teammates to your workspace."
        linkText="Setup your email domain"
        buttonLabel="Invite People"
        buttonIcon={<FiPlus />}
        onButtonClick={() => console.log("Invite clicked")}
        onLinkClick={() => console.log("Link clicked")}
      />
      <InviteTabs
        tabs={[
          { label: "Pending", value: "pending" },
          { label: "Accepted", value: "accepted" },
          { label: "Invite Links", value: "links" },
          { label: "access Links", value: "ok" },
        ]}
        defaultValue="pending"
        searchPlaceholder="Search pending invitations by email"
      />
      <SplitTable data={tableData} />
    </div>
  )
}

export default People
