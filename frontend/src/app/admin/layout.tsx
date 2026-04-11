'use client';

import AdminSidebar from '@/components/Layout/admin/AdminSidebar';
import AdminRouteLoader from '@/components/Layout/admin/AdminRouteLoader';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full bg-gray-50 overflow-hidden h-screen">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto h-screen relative">
        <AdminRouteLoader />
        {children}
      </main>
    </div>
  );
}
