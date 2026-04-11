'use client';

import { AdminHeader } from '@/components/Layout/admin/AdminHeader';
import SecurityDeviceSettings from '@/components/ui/Admin/Element/SecurityDeviceSettings';
import SecuritySettingsRow from '@/components/ui/Admin/Element/SecuritySettingsRow';

export default function SecuritySettingsPage() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col h-full bg-white font-sans">
        <AdminHeader
          title="Security"
          description="Manage sign-in settings and device access controls for your workspace."
          buttonShow={false}
        />
        <div className="px-8 py-6 max-w-4xl">
          <h2 className="text-[15px] font-semibold text-gray-900 mb-1">Sign in Settings</h2>
          <p className="text-sm text-gray-500 mb-4">
            Choose how you want to secure users' sign in experience.
          </p>
          <SecuritySettingsRow />

          <h2 className="text-[15px] font-semibold text-gray-900 mt-8 mb-1">Device Settings</h2>
          <p className="text-sm text-gray-500 mb-4">
            Configure settings for access to Slack and files from unmanaged devices.
          </p>
          <SecurityDeviceSettings />
        </div>
      </div>
    </div>
  );
}
