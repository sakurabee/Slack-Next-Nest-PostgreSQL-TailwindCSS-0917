'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import { api } from '@/services/api';
import { resolveMediaUrl } from '@/lib/utils';
import { ChevronLeft } from 'lucide-react';
import {
  Home, Users, UserCircle, Grid, Link2, Cloud,
  BarChart2, Shield, Settings, ChevronDown, ExternalLink, Lock,
  Icon
} from 'lucide-react';

type NavItem = {
  label: string;
  href: string;
  icon: React.ElementType;
  external?: boolean;
  sub?: { label: string; href: string }[];
};

const navItems: NavItem[] = [
  { label: 'Home', href: '/admin', icon: Home },
  {
    label: 'People', href: '/admin/People', icon: Users,
    sub: [
      { label: 'Members', href: '/admin/People' },
      { label: 'User groups', href: '/admin/People/UserGroups' },
      { label: 'Invitations', href: '/admin/People/Invitations' },
    ],
  },
  { label: 'Profiles', href: '/admin/Profiles', icon: UserCircle },
  { label: 'Integrations', href: '/integrations', icon: Grid, external: true },
  {
    label: 'Slack Connect', href: '/admin/SlackConnect', icon: Link2,
    sub: [
      { label: 'Connections', href: '/admin/SlackConnect' },
      { label: 'Invitations', href: '/admin/SlackConnect/Invitations' },
    ],
  },
  {
    label: 'Salesforce', href: '/admin/Salesforce', icon: Cloud,
    sub: [
      { label: 'Salesforce organizations', href: '/admin/Salesforce' },
      { label: 'Agentforce', href: '/admin/Salesforce/Agentforce' },
    ],
  },
  { label: 'Analytics', href: '/admin/Analytics', icon: BarChart2 },
  {
    label: 'Roles & permissions', href: '/admin/RolePermissions', icon: Shield,
    sub: [
      { label: 'Account', href: '/admin/RolePermissions' },
      { label: 'Roles', href: '/admin/RolePermissions/Roles' },
      { label: 'Feature access', href: '/admin/RolePermissions/FeatureAccess' },
    ],
  },
  {
    label: 'Security', href: '/admin/Security', icon: Lock,
    sub: [
      { label: 'Security settings', href: '/admin/Security' },
      { label: 'SSO & Authentication', href: '/admin/Security/SSO' },
      { label: 'Import & export data', href: '/admin/Security/ImportExport' },
    ],
  },
  {
    label: 'Settings', href: '/admin/Settings', icon: Settings,
    sub: [
      { label: 'Settings & permissions', href: '/admin/Settings' },
      { label: 'Customize', href: '/admin/Settings/Customize' },
      { label: 'Billing', href: '/admin/Settings/Billing' },
      { label: 'Deprecations', href: '/admin/Settings/Deprecations' },
      { label: 'About this workspace', href: '/admin/Settings/About' },
    ],
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  const [workspaceName, setWorkspaceName] = useState<string>('');
  const [workspaceAvatar, setWorkspaceAvatar] = useState<string | null>(null);

  const avatarUrl = resolveMediaUrl(user?.avatar);
  const displayName = user?.display_name || user?.name || 'User';

  // Load workspace info
  useEffect(() => {
    const wsId =
      typeof window !== 'undefined'
        ? localStorage.getItem('currentWorkspaceId')
        : null;
    if (!wsId) return;
    api
      .get(`/workspaces/${wsId}`)
      .then((res: any) => {
        if (res?.ok && res?.workspace) {
          setWorkspaceName(res.workspace.name ?? '');
          setWorkspaceAvatar(res.workspace.avatar ?? null);
        }
      })
      .catch(() => { });
  }, []);

  const wsInitial = workspaceName ? workspaceName[0].toUpperCase() : 'S';
  const wsAvatarUrl = resolveMediaUrl(workspaceAvatar);

  return (
    <aside className="w-[240px] shrink-0 bg-white border-r border-gray-200 flex flex-col h-screen overflow-hidden">

      {/* ── Workspace header ── */}
      <div className="px-4 pt-8 pb-5 flex flex-col items-center gap-2 border-b border-gray-100">
        {wsAvatarUrl ? (
          <img
            src={wsAvatarUrl}
            alt={displayName}
            className="w-16 h-16 rounded-lg object-cover"
          />
        ) : (
          <div className="w-16 h-16 rounded-lg bg-linear-to-br from-[#4a154b] to-[#7c3085] flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-3xl">{wsInitial}</span>
          </div>
        )}
        <span className="text-[15px] font-bold text-gray-900 truncate max-w-[180px] text-center">
          {wsInitial || displayName}
        </span>
        <span className="text-[12px] text-gray-500">Admin console</span>
      </div>

      {/* ── Nav ── */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === '/admin'
              ? pathname === '/admin'
              : pathname === item.href || pathname.startsWith(item.href + '/');

          return (
            <div key={item.href} className="mb-0.5">
              <Link
                href={item.href}
                className={`flex items-center gap-2.5 h-9 px-3 text-[14px] rounded-md transition-colors ${isActive
                  ? 'bg-[#f0e8f0] text-[#4a154b] font-semibold'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
              >
                <Icon size={15} className="shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
                {item.external && (
                  <ExternalLink size={11} className="text-gray-400 shrink-0" />
                )}
              </Link>

              {/* Sub-items — shown when parent is active */}
              {isActive && item.sub && (
                <div className="ml-[26px] mt-0.5 mb-1 border-l border-gray-200 pl-3">
                  {item.sub.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className={`block py-1 text-[13px] rounded transition-colors ${pathname === s.href
                        ? 'text-[#4a154b] font-semibold'
                        : 'text-gray-500 hover:text-gray-800'
                        }`}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* ── Footer: back to Slack + user ── */}
      <div className="border-t border-gray-200">
        <button
          onClick={() => router.push('/chat')}
          className="w-full flex items-center gap-2 px-4 py-2.5 text-[13px] text-gray-500 hover:bg-gray-50 hover:text-gray-800 transition-colors"
        >
          <ChevronLeft size={14} />
          Back to Slack
        </button>
        <div className="flex items-center gap-3 px-4 py-3 border-t border-gray-100">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={displayName}
              className="w-7 h-7 rounded-full object-cover shrink-0"
            />
          ) : (
            <div className="w-7 h-7 rounded-md bg-[#4a154b] flex items-center justify-center text-white text-xs font-bold shrink-0">
              {displayName[0]?.toUpperCase()}
            </div>
          )}
          <span className="text-[13px] font-semibold text-gray-700 flex-1 truncate">
            {displayName}
          </span>
        </div>
      </div>
    </aside>
  );
}
