"use client";

const deviceRows = [
    {
        label: 'File downloads',
        lines: [
            { status: 'Allowed on desktop', desc: 'Members are able to download files on Slack desktop apps.' },
            { status: 'Allowed on mobile', desc: 'Members are able to download files on Slack mobile apps.' },
        ],
        action: 'Edit',
    },
    {
        label: 'Copying messages on mobile devices',
        lines: [
            { status: 'Allowed', desc: 'Members are able to copy messages on Slack mobile apps.' },
        ],
        action: 'Edit',
    },
    {
        label: 'Jailbroken or rooted devices',
        lines: [
            { status: 'Allowed', desc: 'Members on jailbroken or rooted devices can access Slack.' },
        ],
        action: 'Edit',
    },
];

export default function SecurityDeviceSettings() {
    return (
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
    )
}