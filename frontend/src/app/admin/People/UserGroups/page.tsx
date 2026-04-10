'use client';
import React from 'react'
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { AdminHeader } from '@/components/ui/Admin/Element/AdminHeader'
import { Button } from '@/components/ui/Admin/Element/Button'

export default function UserGroupsPage() {
  return (
    <div className="px-8 py-8 w-full">
      <AdminHeader title='User Groups' buttonShow={false} bgColor="bg-[#f8f8f8]" />

      <div className="flex flex-col items-center justify-center py-48 text-center border-t border-t-gray-100">

        <h2 className="text-base font-semibold text-gray-900 mt-4 mb-2">
          Organize your team with user groups
        </h2>
        <p className="text-sm text-gray-500 max-w-md mb-6">
          User groups let you manage entire departments at once, by bundling them together in a group — like @sales or @marketing.{' '}
          <a href="#" className="text-blue-800 hover:underline">Learn More</a>
        </p>
        <Button >Edit User Groups</Button>
        <hr className='w-5/12 mt-12 border border-gray-100 ' />
      </div>
    </div>
  );
}
