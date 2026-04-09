'use client';

import SecurityDeviceSettings from "@/components/ui/Admin/Element/SecurityDeviceSettings";
import SecuritySettingsRow from "@/components/ui/Admin/Element/SecuritySettingsRow";


export default function SecuritySettingsPage() {
  return (
    <div className="px-8 py-8 font-sans">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Security Settings</h1>

      {/* Sign in Settings */}
      <h2 className="text-base font-semibold text-gray-900 mb-1">Sign in Settings</h2>
      <p className="text-sm text-gray-500 mb-4">Choose how you want to secure users' sign in experience.</p>

      <SecuritySettingsRow />

      {/* Device Settings */}
      <h2 className="text-base font-semibold text-gray-900 mb-1">Device Settings</h2>
      <p className="text-sm text-gray-500 mb-4">Configure settings for access to Slack and files from unmanaged devices.</p>
      <SecurityDeviceSettings />
    </div>
  );
}
