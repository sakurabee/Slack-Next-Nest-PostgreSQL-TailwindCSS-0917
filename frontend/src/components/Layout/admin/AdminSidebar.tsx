'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { resolveMediaUrl } from '@/lib/utils';
import {
  Home, Users, UserCircle, Grid, Link2, Cloud,
  BarChart2, Shield, Settings, ChevronDown, ExternalLink, Lock,
  Icon
} from 'lucide-react';

const navItems = [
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
    ]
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
  const { user } = useAuth();
  const avatarUrl = resolveMediaUrl(user?.avatar);
  const displayName = user?.display_name || user?.name || 'User';

  return (
    <aside className=" min-w-[239px] bg-white border-r justify-between border-gray-200 flex flex-col h-screen">
      <div>

        {/* Workspace logo / name */}
        <div className="px-4 w-[full] h-[230px] pt-[40px] pb-[25px] flex items-center flex-col gap-2 mb-1">
          <div className="w-[78px] h-[78px] rounded bg-linear-to-br from-green-400 to-teal-500 flex items-center justify-center">
            <span className="text-white  font-bold text-6xl">S</span>
          </div>
          <span className=" text-gray-800 text-[20px] font-bold truncate">
            {displayName}
          </span>
          <Link href="/chat" className='text-[13px] text-gray-700 hover:text-gray-900 flex items-center gap-1' >Open in Slack<ExternalLink size={10}  /> </Link>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-2 overflow-y-auto py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.href === '/admin'
              ? pathname === '/admin'
              : pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center justify-center gap-3 h-[38px] px-4 text-sm rounded-md mx-1 transition-colors ${isActive
                    ? 'bg-gray-100 text-gray-900 font-medium'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                >

                  <Icon size={16} className="shrink-0" />
                  <span className="flex-1 text-[16px]">{item.label}</span>
                  {item.external && <ExternalLink size={12} className="text-gray-400" />}
                </Link>
                {/* Sub-items shown when active */}
                {isActive && item.sub && (
                  <div className="ml-9 mb-1">
                    {item.sub.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className={`block px-2 py-1 text-[14px] rounded transition-colors ${pathname === s.href
                          ? 'text-gray-900 font-bold'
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
      </div>

      {/* User footer */}
      <div className="border-t border-gray-200 px-4 py-3 w-[239px] h-[56px] bottom-0 flex items-center gap-4">
        {avatarUrl ? (
          <img src={avatarUrl} alt={displayName} className="w-7 h-7 rounded-full object-cover" />
        ) : (
          <div className="w-[32px] h-[32px] rounded-[5px] bg-green-600 flex items-center justify-center text-white text-xs font-bold">
            {displayName[0]?.toUpperCase()}
          </div>
        )}
        <span className="text-[15px]  text-gray-700 font-[900] flex-1 truncate">{displayName}</span>
        <ChevronDown size={14} className="text-gray-400" />
      </div>
    </aside>
  );
}
