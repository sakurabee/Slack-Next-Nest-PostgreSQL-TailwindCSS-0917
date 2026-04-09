'use client';

const signInRows = [
  {
    label: 'Two-factor authentication for email sign-in',
    status: 'Not required',
    desc: 'People can sign in with only their email and password',
    action: 'Edit',
  },
  {
    label: 'Desktop session duration',
    status: 'Disabled',
    desc: 'People can stay logged into Slack indefinitely on desktop apps.',
    action: 'Edit',
  },
  {
    label: 'Mobile session duration',
    status: 'Disabled',
    desc: 'People can stay logged into Slack indefinitely on mobile apps.',
    action: 'Edit',
  },
  {
    label: 'Force Password Reset',
    status: null,
    desc: 'Force members who sign in with an email address and password to create a new password.',
    action: 'Reset',
  },
];

const deviceRows = [
  {
    label: 'File downloads',
    lines: [
      { status: 'Allowed on desktop', desc: 'Members are able to download files on Slack desktop apps.' },
      { status: 'Allowed on mobile', desc: 'Members are able to download files on Slack mobile apps.' },
    ],
    action: 'Edit',
  },
];

export default function SecuritySettingsPage() {
  return (
    <div className="px-8 py-8 max-w-4xl font-sans">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Security Settings</h1>

      {/* Sign in Settings */}
      <h2 className="text-base font-semibold text-gray-900 mb-1">Sign in Settings</h2>
      <p className="text-sm text-gray-500 mb-4">Choose how you want to secure users' sign in experience.</p>

      <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100 mb-8">
        {signInRows.map((row) => (
          <div key={row.label} className="flex items-start justify-between px-5 py-4 gap-4">
            <div className="w-56 shrink-0">
              <p className="text-sm font-medium text-gray-900">{row.label}</p>
            </div>
            <div className="flex-1">
              {row.status && <p className="text-sm font-medium text-gray-900">{row.status}</p>}
              <p className="text-sm text-gray-500">{row.desc}</p>
            </div>
            <button className="shrink-0 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
              {row.action}
            </button>
          </div>
        ))}
      </div>

      {/* Device Settings */}
      <h2 className="text-base font-semibold text-gray-900 mb-1">Device Settings</h2>
      <p className="text-sm text-gray-500 mb-4">Configure settings for access to Slack and files from unmanaged devices.</p>

      <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {deviceRows.map((row) => (
          <div key={row.label} className="flex items-start justify-between px-5 py-4 gap-4">
            <div className="w-56 shrink-0">
              <p className="text-sm font-medium text-gray-900">{row.label}</p>
            </div>
            <div className="flex-1">
              {row.lines.map((l) => (
                <div key={l.status} className="mb-2 last:mb-0">
                  <p className="text-sm font-medium text-gray-900">{l.status}</p>
                  <p className="text-sm text-gray-500">{l.desc}</p>
                </div>
              ))}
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
