'use client';

import AdminSidebar from '@/components/Layout/admin/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full bg-gray-50 overflow-hidden">
      <AdminSidebar />
      <main className="flex-1  ">
        {children}
      </main>
    </div>
  );
}
// overflow-y-auto