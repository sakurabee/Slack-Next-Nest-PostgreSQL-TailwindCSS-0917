'use client';

import { useState, useMemo } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { UserAvatar, SortSelect, SearchInput } from './AdminUI';
import { ADMIN_SORT_OPTIONS } from '../../../../temp/about.constants';
import type { AdminSortOption } from '../../../../temp/about.constants';
import { resolveMediaUrl } from '@/lib/utils';

export function AboutAdminsTab() {
  const { user } = useAuth();
  const [sortBy, setSortBy] = useState<AdminSortOption>('Role');
  const [search, setSearch] = useState('');

  const members = useMemo(() => [
    {
      id:     '1',
      name:   user?.name  || '',
      email:  user?.email || '',
      avatar: resolveMediaUrl(user?.avatar) || null,
      role:   'Primary Owner',
    },
  ], [user]);

  const filtered = useMemo(
    () => members.filter((m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase())
    ),
    [members, search]
  );

  const sorted = useMemo(() => {
    const key = sortBy === 'Name' ? 'name' : 'role';
    return [...filtered].sort((a, b) => a[key].localeCompare(b[key]));
  }, [filtered, sortBy]);

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-end gap-6">
        <SortSelect
          options={ADMIN_SORT_OPTIONS}
          value={sortBy}
          onChange={(v) => setSortBy(v as AdminSortOption)}
        />
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search admins and owners"
          className="flex-1 max-w-sm"
        />
      </div>

      {/* Member list */}
      <div className="divide-y divide-gray-200">
        {sorted.map((m) => (
          <div key={m.id} className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <UserAvatar src={m.avatar} name={m.name} size={40} />
              <div>
                <p className="text-sm font-bold text-gray-900">{m.name}</p>
                <p className="text-sm text-gray-500">{m.email}</p>
              </div>
            </div>
            <span className="text-sm text-gray-700">{m.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
