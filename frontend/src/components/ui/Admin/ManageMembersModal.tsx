"use client";

import { useEffect, useState, useCallback } from "react";
import { X, Search, UserMinus, ShieldOff, ShieldCheck, AlertCircle, ChevronDown } from "lucide-react";
import { api } from "@/services/api";
import { resolveMediaUrl } from "@/lib/utils";
import { useChannel } from "@/hooks/useChannel";

// ── Restriction flags (must match backend RestrictionFlag enum) ──────────────
export const RF = {
    ALL: 1,
    CHANNEL_CHAT: 2,
    DM: 4,
    CHANNEL_CREATE: 8,
} as const;

type RFKey = keyof typeof RF;

function hasFlag(flags: number, flag: number) { return (flags & flag) !== 0; }
function isBlocked(flags: number, flag: number) { return hasFlag(flags, RF.ALL) || hasFlag(flags, flag); }

const RESTRICTION_DEFS: { key: RFKey; label: string; desc: string }[] = [
    { key: "ALL", label: "Block all activity", desc: "Cannot chat, DM, or create channels" },
    { key: "CHANNEL_CHAT", label: "Block channel messages", desc: "Cannot send messages in channels" },
    { key: "DM", label: "Block direct messages", desc: "Cannot send or start DMs" },
    { key: "CHANNEL_CREATE", label: "Block channel creation", desc: "Cannot create new channels" },
];

const DURATION_OPTIONS = [
    { label: "Indefinitely", ms: null as number | null },
    { label: "5 minutes", ms: 5 * 60 * 1000 },
    { label: "30 minutes", ms: 30 * 60 * 1000 },
    { label: "1 hour", ms: 60 * 60 * 1000 },
    { label: "6 hours", ms: 6 * 60 * 60 * 1000 },
    { label: "1 day", ms: 24 * 60 * 60 * 1000 },
    { label: "3 days", ms: 3 * 24 * 60 * 60 * 1000 },
    { label: "7 days", ms: 7 * 24 * 60 * 60 * 1000 },
];

type Member = {
    id: number;
    name: string;
    display_name?: string | null;
    email: string;
    avatar?: string | null;
    status?: string | null;
    restriction_flags: number;
    suspended_until?: string | null;
};

type Props = {
    open: boolean;
    onClose: () => void;
    workspaceId: number | undefined;
    workspaceName?: string;
    currentUserId: number | null;
};

export default function ManageMembersModal({ open, onClose, workspaceId, workspaceName, currentUserId }: Props) {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [actionLoading, setActionLoading] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);

    const { refreshChannels } = useChannel();

    // restrict dialog state
    const [restrictTarget, setRestrictTarget] = useState<Member | null>(null);
    const [pendingFlags, setPendingFlags] = useState(0);
    const [pendingDuration, setPendingDuration] = useState(DURATION_OPTIONS[0]);
    const [showDurationPicker, setShowDurationPicker] = useState(false);

    // remove dialog state
    const [confirmRemove, setConfirmRemove] = useState<Member | null>(null);

    const fetchMembers = useCallback(async () => {
        if (!workspaceId) return;
        setLoading(true); setError(null);
        try {
            const res = await api.get<{ ok: boolean; members: Member[] }>(`/workspaces/${workspaceId}/members`);
            if (res?.ok) setMembers((res.members ?? []).filter((m) => m.id !== currentUserId));
            else setError("Failed to load members.");
        } catch (e: any) {
            setError(e?.response?.data?.message ?? "Failed to load members.");
        } finally { setLoading(false); }
    }, [workspaceId, currentUserId]);

    useEffect(() => { if (open) { setSearch(""); setError(null); fetchMembers(); } }, [open, fetchMembers]);

    useEffect(() => {
        if (!open) return;
        const h = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return;
            if (restrictTarget) { setRestrictTarget(null); return; }
            if (confirmRemove) { setConfirmRemove(null); return; }
            onClose();
        };
        document.addEventListener("keydown", h);
        return () => document.removeEventListener("keydown", h);
    }, [open, onClose, restrictTarget, confirmRemove]);

    const openRestrict = (member: Member) => {
        setError(null);
        setRestrictTarget(member);
        setPendingFlags(member.restriction_flags);
        setPendingDuration(DURATION_OPTIONS[0]);
        setShowDurationPicker(false);
    };

    const toggleFlag = (flag: number) => {
        setPendingFlags((prev) => {
            if (flag === RF.ALL) return prev === RF.ALL ? 0 : RF.ALL;
            // If ALL is set, switching to individual flags
            const base = hasFlag(prev, RF.ALL) ? 0 : prev;
            return hasFlag(base, flag) ? base & ~flag : base | flag;
        });
    };

    const handleRestrictSave = async () => {
        if (!workspaceId || !restrictTarget) return;
        setActionLoading(restrictTarget.id);
        setError(null);
        try {
            const res = await api.patch<{ ok: boolean; flags: number; expires_at: string | null }>(
                `/workspaces/${workspaceId}/members/${restrictTarget.id}/restrictions`,
                { flags: pendingFlags, durationMs: pendingDuration.ms }
            );
            if (res?.ok) {
                setMembers((prev) => prev.map((m) =>
                    m.id === restrictTarget.id
                        ? { ...m, restriction_flags: res.flags, suspended_until: res.expires_at }
                        : m
                ));
                setRestrictTarget(null);
                void refreshChannels();
            } else setError("Failed to save restrictions: " + (res as any)?.error);
        } catch (e: any) {
            setError(e?.response?.data?.message ?? "Request failed.");
        } finally { setActionLoading(null); }
    };

    const handleLiftAll = async (member: Member) => {
        if (!workspaceId) return;
        setActionLoading(member.id); setError(null);
        try {
            const res = await api.patch<{ ok: boolean }>(`/workspaces/${workspaceId}/members/${member.id}/restrictions`, { flags: 0, durationMs: null });
            if (res?.ok) {
                setMembers((prev) => prev.map((m) => m.id === member.id ? { ...m, restriction_flags: 0, suspended_until: null } : m));
                void refreshChannels();
            } else setError("Failed to lift restrictions.");
        } catch (e: any) { setError(e?.response?.data?.message ?? "Request failed."); }
        finally { setActionLoading(null); }
    };

    const handleRemoveConfirmed = async () => {
        if (!workspaceId || !confirmRemove) return;
        const targetId = confirmRemove.id;
        setActionLoading(targetId); setError(null);
        try {
            const res = await api.delete<{ ok: boolean }>(`/workspaces/${workspaceId}/members/${targetId}`);
            if (res?.ok) {
                setMembers((prev) => prev.filter((m) => m.id !== targetId));
                setConfirmRemove(null);
                // Refresh channel member lists so the header count updates immediately
                void refreshChannels();
            } else setError("Remove failed: " + (res as any)?.error);
        } catch (e: any) { setError(e?.response?.data?.message ?? "Remove request failed."); }
        finally { setActionLoading(null); }
    };

    const filtered = members.filter((m) => {
        const q = search.toLowerCase();
        return (m.display_name ?? m.name).toLowerCase().includes(q) || m.email.toLowerCase().includes(q);
    });

    if (!open) return null;

    return (
        <>
            {/* Main modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
                <div className="w-[660px] max-h-[82vh] bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">Manage members</h2>
                            {workspaceName && <p className="text-sm text-gray-500 mt-0.5">{workspaceName}</p>}
                        </div>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition"><X className="w-5 h-5" /></button>
                    </div>

                    {error && (
                        <div className="mx-4 mt-3 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg px-3 py-2 text-sm">
                            <AlertCircle className="w-4 h-4 shrink-0" />{error}
                        </div>
                    )}

                    <div className="px-6 py-3 border-b border-gray-100">
                        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-sky-200">
                            <Search className="w-4 h-4 text-gray-400 shrink-0" />
                            <input type="text" placeholder="Search members..." value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="flex-1 text-sm outline-none bg-transparent text-gray-800 placeholder-gray-400" />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto px-4 py-2">
                        {loading ? (
                            <div className="flex items-center justify-center py-12 text-gray-400 text-sm">Loading members...</div>
                        ) : filtered.length === 0 ? (
                            <div className="flex items-center justify-center py-12 text-gray-400 text-sm">
                                {search ? "No members match your search." : "No members found."}
                            </div>
                        ) : filtered.map((member) => (
                            <MemberRow key={member.id} member={member}
                                actionLoading={actionLoading === member.id}
                                onRestrict={() => openRestrict(member)}
                                onLiftAll={() => handleLiftAll(member)}
                                onRemove={() => { setError(null); setConfirmRemove(member); }} />
                        ))}
                    </div>

                    <div className="px-6 py-3 border-t border-gray-100 text-xs text-[#313131]">
                        {members.length} member{members.length !== 1 ? "s" : ""} in this workspace
                    </div>
                </div>
            </div>

            {/* Restrict dialog */}
            {restrictTarget && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40"
                    onClick={(e) => { if (e.target === e.currentTarget) setRestrictTarget(null); }}>
                    <div className="bg-white rounded-xl shadow-2xl p-6 w-[460px] flex flex-col gap-4">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">Set restrictions</h3>
                            <p className="text-sm text-gray-500 mt-0.5">
                                For <span className="font-semibold text-gray-800">{restrictTarget.display_name ?? restrictTarget.name}</span>
                            </p>
                        </div>

                        {/* Restriction toggles */}
                        <div className="flex flex-col gap-2">
                            {RESTRICTION_DEFS.map(({ key, label, desc }) => {
                                const flag = RF[key];
                                const checked = key === "ALL"
                                    ? pendingFlags === RF.ALL
                                    : hasFlag(pendingFlags, RF.ALL) || hasFlag(pendingFlags, flag);
                                const isIndirect = key !== "ALL" && hasFlag(pendingFlags, RF.ALL);
                                return (
                                    <label key={key}
                                        className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition select-none ${checked ? "border-[#4a154b] bg-[#f5eef6]" : "border-gray-200 hover:bg-gray-50"}`}>
                                        <input type="checkbox" checked={checked} disabled={isIndirect}
                                            onChange={() => !isIndirect && toggleFlag(flag)}
                                            className="mt-0.5 accent-[#4a154b] w-4 h-4 shrink-0 cursor-pointer" />
                                        <div>
                                            <p className={`text-sm font-semibold ${checked ? "text-[#4a154b]" : "text-gray-800"}`}>{label}</p>
                                            <p className="text-xs text-gray-500">{desc}</p>
                                        </div>
                                    </label>
                                );
                            })}
                        </div>

                        {/* Duration picker */}
                        {pendingFlags > 0 && (
                            <div className="relative">
                                <p className="text-sm font-semibold text-gray-700 mb-1.5">Duration</p>
                                <button type="button" onClick={() => setShowDurationPicker((v) => !v)}
                                    className="w-full flex items-center justify-between px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-800 hover:bg-gray-50 transition">
                                    {pendingDuration.label}
                                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showDurationPicker ? "rotate-180" : ""}`} />
                                </button>
                                {showDurationPicker && (
                                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 overflow-hidden">
                                        {DURATION_OPTIONS.map((opt) => (
                                            <button key={opt.label} type="button"
                                                onClick={() => { setPendingDuration(opt); setShowDurationPicker(false); }}
                                                className={`w-full text-left px-3 py-2 text-sm transition hover:bg-gray-50 ${pendingDuration.label === opt.label ? "text-[#4a154b] font-semibold bg-[#f5eef6]" : "text-gray-700"}`}>
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="flex justify-end gap-3 pt-1">
                            <button type="button" onClick={() => setRestrictTarget(null)}
                                className="px-4 py-2 text-sm font-bold rounded-lg border border-gray-300 text-gray-800 hover:bg-gray-100 transition">
                                Cancel
                            </button>
                            <button type="button" onClick={handleRestrictSave}
                                disabled={actionLoading === restrictTarget.id}
                                className="px-4 py-2 text-sm font-bold rounded-lg bg-[#007A5A] text-white hover:bg-[#006b4f] transition disabled:opacity-50 cursor-pointer">
                                {actionLoading === restrictTarget.id ? "Saving..." : pendingFlags === 0 ? "Lift all restrictions" : "Apply restrictions"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Confirm remove dialog */}
            {confirmRemove && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40"
                    onClick={(e) => { if (e.target === e.currentTarget) setConfirmRemove(null); }}>
                    <div className="bg-white rounded-xl shadow-2xl p-6 w-[420px] flex flex-col gap-4">
                        <h3 className="text-lg font-bold text-gray-900">Remove member?</h3>
                        <p className="text-sm text-gray-600">
                            <span className="font-semibold">{confirmRemove.display_name ?? confirmRemove.name}</span> will be removed from{" "}
                            <span className="font-semibold">{workspaceName ?? "this workspace"}</span> and lose access to all channels.
                        </p>
                        <p className="text-sm text-amber-700 bg-amber-100 rounded-lg px-3 py-2">
                            Their workspace invitation will also be revoked. They must receive a new invitation to rejoin.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button type="button" onClick={() => setConfirmRemove(null)}
                                className="px-4 py-2 text-sm font-bold text-gray-800 hover:bg-gray-100 rounded-lg border border-gray-300 transition">
                                Cancel
                            </button>
                            <button type="button" onClick={handleRemoveConfirmed}
                                disabled={actionLoading === confirmRemove.id}
                                className="px-4 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700 transition disabled:opacity-50 cursor-pointer">
                                {actionLoading === confirmRemove.id ? "Removing..." : "Remove"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatExpiry(until: string | null | undefined): string | null {
    if (!until) return null;
    const diff = new Date(until).getTime() - Date.now();
    if (diff <= 0) return null;
    const m = Math.round(diff / 60000);
    if (m < 60) return `${m}m`;
    const h = Math.round(diff / 3600000);
    if (h < 24) return `${h}h`;
    return `${Math.round(diff / 86400000)}d`;
}

function restrictionBadges(flags: number): { label: string; color: string }[] {
    if (flags === 0) return [];
    if (hasFlag(flags, RF.ALL)) return [{ label: "All blocked", color: "bg-red-100 text-red-700" }];
    const badges = [];
    if (hasFlag(flags, RF.CHANNEL_CHAT)) badges.push({ label: "No channel chat", color: "bg-orange-100 text-orange-700" });
    if (hasFlag(flags, RF.DM)) badges.push({ label: "No DMs", color: "bg-orange-100 text-orange-700" });
    if (hasFlag(flags, RF.CHANNEL_CREATE)) badges.push({ label: "No channel creation", color: "bg-yellow-100 text-yellow-700" });
    return badges;
}

function MemberRow({ member, actionLoading, onRestrict, onLiftAll, onRemove }: {
    member: Member;
    actionLoading: boolean;
    onRestrict: () => void;
    onLiftAll: () => void;
    onRemove: () => void;
}) {
    const displayName = member.display_name ?? member.name;
    const avatarSrc = resolveMediaUrl(member.avatar ?? undefined) ?? "/sidebar/init-avatar.png";
    const badges = restrictionBadges(member.restriction_flags);
    const hasRestrictions = member.restriction_flags > 0;
    const expiryLabel = formatExpiry(member.suspended_until);

    return (
        <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition ${hasRestrictions ? "bg-red-50" : "hover:bg-gray-100"}`}>
            <div className="shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatarSrc} alt={displayName}
                    className={`w-9 h-9 rounded-lg object-cover ${hasRestrictions ? "opacity-60 grayscale" : ""}`}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/sidebar/init-avatar.png"; }} />
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-sm font-semibold text-gray-900 truncate">{displayName}</span>
                    {badges.map((b) => (
                        <span key={b.label} className={`text-[10px] px-1.5 py-0.5 rounded font-medium whitespace-nowrap ${b.color}`}>
                            {b.label}
                        </span>
                    ))}
                    {expiryLabel && hasRestrictions && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded font-medium bg-gray-100 text-gray-500 whitespace-nowrap">
                            {expiryLabel} left
                        </span>
                    )}
                </div>
                <p className="text-xs text-[#1d1d1d] truncate">{member.email}</p>
            </div>

            <div className="flex items-center gap-1 shrink-0">
                {hasRestrictions ? (
                    <>
                        <button type="button" onClick={onRestrict} disabled={actionLoading}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-orange-50 text-orange-700 hover:bg-orange-100 transition disabled:opacity-50 cursor-pointer">
                            <ShieldOff className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button type="button" onClick={onLiftAll} disabled={actionLoading}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-green-50 text-green-700 hover:bg-green-100 transition disabled:opacity-50 cursor-pointer">
                            <ShieldCheck className="w-3.5 h-3.5" /> Lift all
                        </button>
                    </>
                ) : (
                    <button type="button" onClick={onRestrict} disabled={actionLoading}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-blue-100 text-blue-600 hover:bg-blue-200 transition disabled:opacity-50 cursor-pointer">
                        <ShieldOff className="w-3.5 h-3.5" /> Restrict
                    </button>
                )}
                <button type="button" onClick={onRemove} disabled={actionLoading}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-red-100 text-red-600 hover:bg-red-200 transition disabled:opacity-50 cursor-pointer">
                    <UserMinus className="w-3.5 h-3.5" /> Delete User
                </button>
            </div>
        </div>
    );
}
