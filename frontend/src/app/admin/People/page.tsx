"use client";

import React from 'react'
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader'
import { InviteTabs } from '@/components/ui/Admin/Element/InviteTabs'
import { SplitTable } from '@/components/ui/Admin/Element/SplitTable'
import { TableSearch } from '@/components/ui/Admin/Element/TableSearch'
import { FiPlus } from "react-icons/fi";

// type TableData = {
//   left: { id: string; name: string }[];
//   right: {
//     id: string;
//     email: string;
//     role: string;
//     status: string;
//     auth: string;
//     joined: string;
//   }[];
// };

// const People = () => {
//   const tableData = {
//     left: [
//       { id: "1", name: "jeans.torre14" },
//       { id: "2", name: "alice.dev" },
//       { id: "3", name: "bob.smith" },
//     ],
//     right: [
//       {
//         id: "UOARDBF795Z",
//         email: "jeans.torre14@gmail.com",
//         role: "Primary Workspace Owner",
//         status: "Active",
//         auth: "Default",
//         joined: "2024-01-01",
//       },
//       {
//         id: "UOARDBF123A",
//         email: "alice@gmail.com",
//         role: "Member",
//         status: "Active",
//         auth: "Google",
//         joined: "2024-02-10",
//       },
//       {
//         id: "UOARDBF456B",
//         email: "bob@gmail.com",
//         role: "Admin",
//         status: "Inactive",
//         auth: "Default",
//         joined: "2024-03-05",
//       },
//     ],
//   };
//   return (
//     <div className="h-full ">
//       {/* Welcome to Slack ! */}
//       <AdminHeader
//         title="Invite people"
//         description="Add teammates to your workspace."
//         linkText="Setup your email domain"
//         buttonLabel="Invite People"
//         buttonIcon={<FiPlus />}
//         onButtonClick={() => console.log("Invite clicked")}
//         onLinkClick={() => console.log("Link clicked")}
//       />
//       <InviteTabs
//         tabs={[
//           { label: "Pending", value: "pending" },
//           { label: "Accepted", value: "accepted" },
//           { label: "Invite Links", value: "links" },
//           { label: "access Links", value: "ok" },
//         ]}
//         defaultValue="pending"
//         searchPlaceholder="Search pending invitations by email"
//       />
//       <SplitTable data={tableData} />
//     </div>
//   )
// }

// export default People

import { useState } from 'react';
import { Search, SlidersHorizontal, MoreHorizontal } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const TABS = ['Members', 'User groups', 'Invitations'];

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

  return (
    <div className="px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manage members</h1>
        <button className="px-4 py-2 bg-green-700 text-white text-sm rounded-md font-medium hover:bg-green-800">
          Invite People
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 mb-4">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              tab === t ? 'border-green-700 text-green-700' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Members' && (
        <>
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span>{filtered.length} member{filtered.length !== 1 ? 's' : ''}</span>
              <button className="text-green-700 hover:underline">Export full member list</button>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 rounded-md text-sm text-gray-600 hover:bg-gray-50">
                <SlidersHorizontal size={14} /> Filter
              </button>
              <div className="relative">
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by name, email, or ID..."
                  className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm w-56 focus:outline-none focus:ring-1 focus:ring-green-600"
                />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-green-700 cursor-pointer">Full name ↑</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Member ID</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Display name</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Email address</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Account type</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((m) => (
                  <tr key={m.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3 flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-green-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {m.name[0]?.toUpperCase()}
                      </div>
                      <span className="font-medium text-gray-900">{m.name}</span>
                      <button className="ml-1 text-gray-400 hover:text-gray-600"><MoreHorizontal size={14} /></button>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{m.id}</td>
                    <td className="px-4 py-3 text-gray-600">{m.displayName}</td>
                    <td className="px-4 py-3 text-gray-600">{m.email}</td>
                    <td className="px-4 py-3 text-gray-600">{m.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab !== 'Members' && (
        <div className="flex items-center justify-center h-48 text-gray-400 text-sm">
          No {tab.toLowerCase()} yet.
        </div>
      )}
    </div>
  );
}