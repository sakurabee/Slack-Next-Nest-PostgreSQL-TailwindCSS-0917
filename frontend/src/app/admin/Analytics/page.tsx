'use client';
import { FiPlus } from "react-icons/fi";

import { AdminHeader } from '@/components/ui/Admin/Element/adminHeader';
import { BarChart2, Users, MessageSquare, Hash } from 'lucide-react';

const stats = [
  { label: 'Total members', value: '1', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Messages sent (30d)', value: '—', icon: MessageSquare, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Active channels', value: '—', icon: Hash, color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'Daily active users', value: '—', icon: BarChart2, color: 'text-orange-600', bg: 'bg-orange-50' },
];

export default function AnalyticsPage() {
  return (
    <div className="px-8 py-8">
      <AdminHeader
        title="Initations"
      
        description="Invite others to join your workspace. You can also allow members to sign up using your company’s email domain."
        linkText="Setup your email domain"
        buttonLabel="Invite People"
        onButtonClick={() => console.log("Invite clicked")}
        onLinkClick={() => console.log("Link clicked")}
      />
      <div className="grid grid-cols-2 gap-4 max-w-2xl mb-8">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white border border-gray-200 rounded-lg p-5 flex items-center gap-4">
              <div className={`${s.bg} w-10 h-10 rounded-lg flex items-center justify-center`}>
                <Icon size={20} className={s.color} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 max-w-2xl">
        <p className="font-semibold text-gray-900 mb-1">Message activity</p>
        <p className="text-xs text-gray-500 mb-4">Last 30 days</p>
        <div className="h-32 flex items-end gap-1">
          {Array.from({ length: 30 }, (_, i) => (
            <div
              key={i}
              className="flex-1 bg-green-200 rounded-t"
              style={{ height: `${Math.random() * 80 + 10}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
