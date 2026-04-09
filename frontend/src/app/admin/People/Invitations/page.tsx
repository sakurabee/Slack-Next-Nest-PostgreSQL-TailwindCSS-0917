'use client';

import React from 'react'
import { useState } from 'react';
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader'
import { InviteTabs } from '@/components/ui/Admin/Element/InviteTabs'

const TABS = ['Pending', 'Accepted', 'Invite Links'];

export default function InvitationsPage() {
  const [tab, setTab] = useState('Pending');
  const [search, setSearch] = useState('');

  return (
    <>
      <div className="px-8 pt-8">
        <AdminHeader
          title="Invitations"
          description="Invite other to join your workspace. You can also allow members to sign up using your company's email domain."
          linkText='Setup your email domain.'
          buttonLabel="Invite People"
          onButtonClick={() => console.log("Invite clicked")}
          onLinkClick={() => console.log("Link clicked")}
        />

        {/* Tabs */}
        <div className="flex gap-1 mt-4 mb-2">
          <InviteTabs tabs={[
            { label: "Pending", value: "pending" },
            { label: "Accepted", value: "accepted" },
            { label: "Invite Links", value: "links" },
          ]}
            defaultValue="pending"
            searchPlaceholder="Search pending invitations by email" />
        </div>
      </div>
      <div className='bg-white h-full p-3 border-t-2 border-t-gray-300'>
        <p className='text-center font-sans py-16'>There are currently no pending invitations</p>
      </div>
    </>
  );
}
