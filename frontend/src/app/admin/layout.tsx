'use client';

import AdminSidebar from '@/components/Layout/admin/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full bg-gray-50 overflow-hidden h-screen">
      <AdminSidebar />
      <main className="flex-1 min-h-0 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
// overflow-y-auto