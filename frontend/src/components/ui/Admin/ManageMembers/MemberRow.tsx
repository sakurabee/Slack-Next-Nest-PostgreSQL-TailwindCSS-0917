"use client";

import { ShieldOff, ShieldCheck, UserMinus } from "lucide-react";
import { resolveMediaUrl } from "@/lib/utils";
import { Member, restrictionBadges, formatExpiry } from "./memberUtils";

type Props = {
    member: Member;
    actionLoading: boolean;
    onRestrict: () => void;
    onLiftAll: () => void;
    onRemove: () => void;
};

export function MemberRow({ member, actionLoading, onRestrict, onLiftAll, onRemove }: Props) {
    const displayName = member.display_name ?? member.name;
    const avatarSrc = resolveMediaUrl(member.avatar ?? undefined) ?? "/sidebar/init-avatar.png";
    const badges = restrictionBadges(member.restriction_flags);
    const hasRestrictions = member.restriction_flags > 0;
    const expiryLabel = formatExpiry(member.suspended_until);

    return (
        <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition ${hasRestrictions ? "bg-red-50" : "hover:bg-gray-100"}`}>
            <div className="shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatarSrc} alt={displayName} className={`w-9 h-9 rounded-lg object-cover ${hasRestrictions ? "opacity-60 grayscale" : ""}`} onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/sidebar/init-avatar.png"; }} />
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-sm font-semibold text-gray-900 truncate">{displayName}</span>
                    {badges.map((b) => <span key={b.label} className={`text-[10px] px-1.5 py-0.5 rounded font-medium whitespace-nowrap ${b.color}`}>{b.label}</span>)}
                    {expiryLabel && hasRestrictions && <span className="text-[10px] px-1.5 py-0.5 rounded font-medium bg-gray-100 text-gray-500 whitespace-nowrap">{expiryLabel} left</span>}
                </div>
                <p className="text-xs text-[#1d1d1d] truncate">{member.email}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
                {hasRestrictions ? (
                    <>
                        <button type="button" onClick={onRestrict} disabled={actionLoading} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-orange-50 text-orange-700 hover:bg-orange-100 transition disabled:opacity-50 cursor-pointer"><ShieldOff className="w-3.5 h-3.5" /> Edit</button>
                        <button type="button" onClick={onLiftAll} disabled={actionLoading} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-green-50 text-green-700 hover:bg-green-100 transition disabled:opacity-50 cursor-pointer"><ShieldCheck className="w-3.5 h-3.5" /> Lift all</button>
                    </>
                ) : (
                    <button type="button" onClick={onRestrict} disabled={actionLoading} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-blue-100 text-blue-600 hover:bg-blue-200 transition disabled:opacity-50 cursor-pointer"><ShieldOff className="w-3.5 h-3.5" /> Restrict</button>
                )}
                <button type="button" onClick={onRemove} disabled={actionLoading} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-red-100 text-red-600 hover:bg-red-200 transition disabled:opacity-50 cursor-pointer"><UserMinus className="w-3.5 h-3.5" /> Delete User</button>
            </div>
        </div>
    );
}
