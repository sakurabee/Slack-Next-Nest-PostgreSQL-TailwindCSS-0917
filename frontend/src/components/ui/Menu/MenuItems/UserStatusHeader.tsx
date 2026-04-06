"use client";

import { resolveMediaUrl } from "@/lib/utils";

type User = { id?: string | number; name?: string; display_name?: string | null; avatar?: string | null; email?: string; status?: string | null };

function statusDotClass(status?: string | null) {
    switch (status) { case "away": return "bg-amber-400"; case "busy": return "bg-red-500"; case "offline": return "bg-gray-400"; default: return "bg-[#2bac76]"; }
}
function statusLabel(status?: string | null) {
    switch (status) { case "away": return "Away"; case "busy": return "Busy"; case "offline": return "Offline"; default: return "Active"; }
}

export function UserStatusHeader({ user }: { user: User | null }) {
    return (
        <div className="px-4 pb-3 flex items-start gap-3">
            <div className="w-9 h-9 bg-gray-200 rounded-md shrink-0 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resolveMediaUrl(user?.avatar ?? undefined) ?? "/sidebar/init-avatar.png"} alt="" className="w-full h-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/sidebar/init-avatar.png"; }} />
            </div>
            <div className="overflow-hidden min-w-0">
                <div className="font-black text-[15px] leading-tight truncate">{user?.display_name || user?.name || "Signed in"}</div>
                <div className="flex items-center gap-1.5 text-[13px] text-gray-500 mt-0.5">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${statusDotClass(user?.status)}`} />
                    {statusLabel(user?.status)}
                </div>
                {user?.email && <div className="text-[12px] text-gray-500 truncate mt-0.5">{user.email}</div>}
            </div>
        </div>
    );
}
