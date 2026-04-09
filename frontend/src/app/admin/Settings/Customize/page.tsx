'use client';

const rows = [
  { title: 'Workspace icon', desc: 'Upload a custom icon to represent your workspace.' },
  { title: 'Slackbot responses', desc: 'Add custom responses for Slackbot to reply with.' },
  { title: 'Loading messages', desc: 'Add custom loading messages that appear when Slack loads.' },
];

export default function CustomizePage() {
  return (
    <div className="px-8 py-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Customize</h1>
      <p className="text-sm text-gray-500 mb-6">Personalize your workspace's look and feel.</p>

      <div className="border border-gray-200 rounded-lg bg-white divide-y divide-gray-100">
        {rows.map((row) => (
          <div key={row.title} className="flex items-start justify-between px-5 py-5 gap-6">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 mb-1">{row.title}</p>
              <p className="text-sm text-gray-500">{row.desc}</p>
            </div>
            <button className="shrink-0 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50">
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
