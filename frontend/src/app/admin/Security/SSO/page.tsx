'use client';

import AuthList from "@/components/ui/Admin/Element/AuthList";


const rows = [
  {
    label: 'Google Auth',
    lines: ["Members can sign in with their Google account",
      "Sync email addresses and display names"],
    action: 'Edit',
  },
  {
    label: 'An identity provider or custom SAML',
    lines: ["Members can sign in through SSO",
      "Sync additional profile fields, including custom ones you’ve created",
      "Automatically provision and use rule-based access in your identity provider"],
    action: 'Edit',
  },
];

export default function SSOPage() {
  return (
    <div className="px-8 py-8 font-sans flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">SSO & Authentication</h1>

      <div className="flex gap-3 text-sm bg-[#f5edc9] rounded-xl p-3">
        <div>
          <img src="/alert.svg" alt="Alert!!!" width={22} height={22} />
        </div>
        <div>
          <p><strong>Re-authentication is required to set up SSO.</strong></p>
          <p>To help maintain security, you will be prompted to re-authenticate before you configure your authentication provider.</p>
        </div>
      </div>

      <h2 className="text-base font-semibold text-gray-900 mb-1">Choose an authentication method</h2>

      <div className="bg-white ">
        {rows.map((row) => (
          <AuthList
            label = {row.label}
            lines = {row.lines}
            action = {row.action}
          />
        ))}
      </div>
    </div>
  );
}
