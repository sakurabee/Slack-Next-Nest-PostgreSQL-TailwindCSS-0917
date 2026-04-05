"use client";

// Admin Tools hover panel — shown when hovering the Admin button in the sidebar

type Props = {
    onManageMembers?: () => void;
    onEditWorkspace?: () => void;
};

const adminMenuItems = [
    "Manage Salesforce organizations",
    "Manage Agentforce",
    "Manage roles",
    "Slack Connect invites",
    "Apps & workflows",
    "Data exports",
    "Workspace analytics",
];

export default function AdminToolsPanel({ onManageMembers, onEditWorkspace }: Props) {
    return (
        <div className="w-[320px] p-3 font-sans rounded-xl bg-white shadow-2xl border border-gray-200 overflow-hidden py-3">
            {/* Header */}
            <div className="px-4 pb-2">
                <p className="text-xl font-bold text-gray-900">Admin Tools</p>
            </div>
            <div className="my-1 border-t border-gray-100" />

            {/* Current plan row */}
            <div className="mx-3 mb-2 flex items-center justify-between rounded-lg px-3 py-2">
                <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#4A154B]">
                        <img src="/slack.png" alt="" />
                    </div>
                    <div>
                        <p className="text-[14px] text-gray-500 leading-none">Current plan</p>
                        <p className="text-[16px] font-semibold text-gray-900">Slack Free</p>
                    </div>
                </div>
                <button className="text-[15px] font-medium text-[#1264a3] hover:underline">
                    Manage billing
                </button>
            </div>

            {/* Divider */}
            <div className="my-1 border-t border-gray-100" />

            {/* Static items */}
            <button className="flex w-full items-center gap-2 px-4 py-1.5 text-[15px] text-gray-800 hover:bg-gray-100">
                <svg className="h-4 w-4 shrink-0 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Workspace settings
            </button>

            <button
                onClick={onEditWorkspace}
                className="flex w-full items-center justify-between px-4 py-1.5 text-[15px] text-gray-800 hover:bg-gray-100">
                <span className="flex items-center gap-2">
                    <svg className="h-4 w-4 shrink-0 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H9v-2a2 2 0 01.586-1.414z" />
                    </svg>
                    Edit workspace
                </span>
                <svg className="h-3.5 w-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
            </button>

            {/* Divider */}
            <div className="my-1 border-t border-gray-100" />

            {/* Manage members — wired up */}
            <button
                onClick={onManageMembers}
                className="flex w-full items-center px-4 py-1 text-[15px] text-gray-800 hover:bg-gray-100"
            >
                Manage members
            </button>

            {/* Dynamic menu items */}
            {adminMenuItems.map((item) => (
                <button
                    key={item}
                    className="flex w-full items-center px-4 py-1 text-[15px] text-gray-800 hover:bg-gray-100"
                >
                    {item}
                </button>
            ))}
        </div>
    );
}
