'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { api } from '@/services/api';
import { resolveMediaUrl } from '@/lib/utils';
import { AdminHeader } from '@/components/Layout/admin/adminHeader';
import { TableSearch } from '@/components/ui/Admin/Element/TableSearch';
import { SplitTable } from '@/components/ui/Admin/Element/SplitTable';

type Member = {
  id: number;
  name: string;
  display_name: string | null;
  email: string;
  avatar: string | null;
  status: string;
};

export default function PeoplePage() {
  const { user } = useAuth();
  const [members, setMembers] = useState<Member[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchMembers = useCallback(async () => {
    const wsId =
      typeof window !== 'undefined'
        ? localStorage.getItem('currentWorkspaceId')
        : null;
    if (!wsId) return;
    try {
      const res = await api.get<{ ok: boolean; members: Member[] }>(
        `/workspaces/${wsId}/members`,
      );
      if (res?.ok) setMembers(res.members);
    } catch {
      // silently fail — table stays empty
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

  const filtered = members.filter(
    (m) =>
      (m.display_name ?? m.name).toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()),
  );

  // Shape for SplitTable
  const rows = filtered.map((m) => ({
    id: String(m.id),
    name: m.display_name || m.name,
    email: m.email,
    account_type: m.id === Number(user?.id) ? 'Admin' : 'Member',
    billing_status: 'Active',
    authentication: 'Email',
    status: m.status ?? 'online',
    avatar: resolveMediaUrl(m.avatar) ?? null,
  }));

  return (
    <div className="flex flex-col h-full bg-white">
      <AdminHeader
        title="Manage members"
        description="View and manage everyone in your workspace."
        buttonLabel="Invite People"
        onButtonClick={() => console.log('Invite clicked')}
      />

      <TableSearch
        memberCount={filtered.length}
        label="member"
        linkLabel="Export full member list"
        onSearchChange={setSearch}
        filterLabel="Filter"
      />

      {loading ? (
        <div className="flex-1 flex items-center justify-center text-sm text-gray-400">
          Loading members…
        </div>
      ) : (
        <div className="flex-1 px-3 overflow-hidden">
          <SplitTable
            data={rows}
            leftColumn={{
              key: 'name',
              title: 'Full name',
              render: (row) => (
                <div className="flex items-center gap-2">
                  {row.avatar ? (
                    <img
                      src={row.avatar}
                      alt={row.name}
                      className="w-6 h-6 rounded-md object-cover shrink-0"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-md bg-[#4a154b] flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                      {row.name?.[0]?.toUpperCase()}
                    </div>
                  )}
                  <span className="font-medium text-gray-900 truncate">
                    {row.name}
                  </span>
                </div>
              ),
            }}
            columns={[
              { key: 'id', title: 'Member ID' },
              { key: 'email', title: 'Email address' },
              { key: 'account_type', title: 'Account type' },
              { key: 'billing_status', title: 'Billing status' },
              { key: 'authentication', title: 'Authentication' },
              { key: 'status', title: 'Status' },
            ]}
          />
        </div>
      )}
    </div>
  );
}
