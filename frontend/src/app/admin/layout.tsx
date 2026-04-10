'use client';

import AdminSidebar from '@/components/Layout/admin/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto h-screen ">
        {children}
      </main>
    </div>
  );
}
