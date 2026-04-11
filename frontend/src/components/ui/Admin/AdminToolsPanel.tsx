"use client";

import { useRouter } from "next/navigation";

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
    const router = useRouter();
    return (
        <div className="w-80 p-3 font-sans rounded-xl bg-white shadow-2xl border border-gray-200 overflow-hidden py-3">
            {/* Header */}
            <div className="px-4 pb-2">
                <p className="text-[15px] font-bold text-gray-900">Admin Tools</p>
            </div>
            <div className="my-1 border-t border-gray-100" />

            {/* Current plan row */}
            <div className="mx-3 mb-2 flex items-center justify-between rounded-lg px-1 py-2"
                onClick={() => router.push("/admin")}
            >
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#ffffff] shadow-lg">
                        <img src="/slack.png" alt="" width={16} height={16} />
                    </div>
                    <div>
                        <p className="text-[12px] text-gray-500 leading-none">Current plan</p>
                        <p className="text-[16px] font-semibold text-gray-900">Slack Free</p>
                    </div>
                </div>
                <button className="text-[15px] font-normal cursor-pointer text-[#1264a3]">
                    Manage billing
                </button>
            </div>

            {/* Divider */}
            <div className="my-1 border-t border-[#e2e2e2]" />

            {/* Static items */}
            <button
                onClick={() => router.push('/admin')}
                className="flex w-full items-center gap-2 px-4 py-1.5 text-[15px] font-medium text-[#1D1C1D] hover:bg-gray-100 cursor-pointer"
            >
                <img src="/sidebar/workspace.svg" alt="" width={16} height={16} className="opacity-70" />
                Workspace settings
            </button>

            <button onClick={onEditWorkspace} className="flex w-full items-center justify-between px-4 py-1.5 text-[15px] cursor-pointer font-medium text-[#1D1C1D] hover:bg-gray-100">
                <span className="flex items-center gap-2">
                    <img src="/sidebar/edit_workspace.svg" alt="" width={16} height={16} className="opacity-70" />
                    Edit workspace
                </span>
                <svg className="h-3.5 w-3.5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
            </button>

            {/* Divider */}
            <div className="my-1 border-t border-[#e2e2e2]" />

            {/* Manage members — wired up */}
            <button
                onClick={onManageMembers}
                className="flex w-full items-center px-4 py-1 text-[15px] font-medium text-[#1D1C1D] hover:bg-gray-100 cursor-pointer"
            >
                Manage members
            </button>

            {/* Dynamic menu items */}
            {adminMenuItems.map((item) => (
                <button
                    key={item}
                    className="flex w-full items-center px-4 py-1 text-[15px] font-medium text-[#1D1C1D] hover:bg-gray-100 cursor-pointer"
                >
                    {item}
                </button>
            ))}
        </div>
    );
}
