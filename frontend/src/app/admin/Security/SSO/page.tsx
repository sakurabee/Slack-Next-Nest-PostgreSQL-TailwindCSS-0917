'use client';

const rows = [
  {
    label: 'Sign in with Slack',
    status: 'Enabled',
    desc: 'Members can sign in using their Slack credentials.',
    action: 'Edit',
  },
  {
    label: 'SAML authentication',
    status: 'Not configured',
    desc: 'Connect an identity provider to enable SAML-based single sign-on.',
    action: 'Configure',
  },
  {
    label: 'Google OAuth',
    status: 'Disabled',
    desc: 'Allow members to sign in with their Google account.',
    action: 'Edit',
  },
];

export default function SSOPage() {
  return (
    <div className="px-8 py-8 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">SSO & Authentication</h1>

      <h2 className="text-base font-semibold text-gray-900 mb-1">Authentication methods</h2>
      <p className="text-sm text-gray-500 mb-4">
        Configure how members authenticate to your workspace.
      </p>

      <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {rows.map((row) => (
          <div key={row.label} className="flex items-start justify-between px-5 py-4 gap-4">
            <div className="w-56 shrink-0">
              <p className="text-sm font-medium text-gray-900">{row.label}</p>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{row.status}</p>
              <p className="text-sm text-gray-500">{row.desc}</p>
            </div>
            <button className="shrink-0 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
              {row.action}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
