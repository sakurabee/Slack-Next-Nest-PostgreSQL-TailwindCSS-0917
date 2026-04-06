"use client";

import { useEffect, useState, useCallback } from "react";
import { X, Search, AlertCircle } from "lucide-react";
import { api } from "@/services/api";
import { useChannel } from "@/hooks/useChannel";
import { Member } from "./ManageMembers/memberUtils";
import { MemberRow } from "./ManageMembers/MemberRow";
import { RestrictDialog } from "./ManageMembers/RestrictDialog";
import { ConfirmRemoveDialog } from "./ManageMembers/ConfirmRemoveDialog";

type Props = {
    open: boolean; onClose: () => void;
    workspaceId: number | undefined; workspaceName?: string; currentUserId: number | null;
};

export default function ManageMembersModal({ open, onClose, workspaceId, workspaceName, currentUserId }: Props) {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [actionLoading, setActionLoading] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [restrictTarget, setRestrictTarget] = useState<Member | null>(null);
    const [confirmRemove, setConfirmRemove] = useState<Member | null>(null);
    const { refreshChannels } = useChannel();

    const fetchMembers = useCallback(async () => {
        if (!workspaceId) return;
        setLoading(true); setError(null);
        try {
            const res = await api.get<{ ok: boolean; members: Member[] }>(`/workspaces/${workspaceId}/members`);
            if (res?.ok) setMembers((res.members ?? []).filter((m) => m.id !== currentUserId));
            else setError("Failed to load members.");
        } catch (e: any) { setError(e?.response?.data?.message ?? "Failed to load members."); }
        finally { setLoading(false); }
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

    const handleRestrictSave = async (flags: number, durationMs: number | null) => {
        if (!workspaceId || !restrictTarget) return;
        setActionLoading(restrictTarget.id); setError(null);
        try {
            const res = await api.patch<{ ok: boolean; flags: number; expires_at: string | null }>(`/workspaces/${workspaceId}/members/${restrictTarget.id}/restrictions`, { flags, durationMs });
            if (res?.ok) { setMembers((prev) => prev.map((m) => m.id === restrictTarget.id ? { ...m, restriction_flags: res.flags, suspended_until: res.expires_at } : m)); setRestrictTarget(null); void refreshChannels(); }
            else setError("Failed to save restrictions.");
        } catch (e: any) { setError(e?.response?.data?.message ?? "Request failed."); }
        finally { setActionLoading(null); }
    };

    const handleLiftAll = async (member: Member) => {
        if (!workspaceId) return;
        setActionLoading(member.id); setError(null);
        try {
            const res = await api.patch<{ ok: boolean }>(`/workspaces/${workspaceId}/members/${member.id}/restrictions`, { flags: 0, durationMs: null });
            if (res?.ok) { setMembers((prev) => prev.map((m) => m.id === member.id ? { ...m, restriction_flags: 0, suspended_until: null } : m)); void refreshChannels(); }
            else setError("Failed to lift restrictions.");
        } catch (e: any) { setError(e?.response?.data?.message ?? "Request failed."); }
        finally { setActionLoading(null); }
    };

    const handleRemoveConfirmed = async () => {
        if (!workspaceId || !confirmRemove) return;
        const targetId = confirmRemove.id;
        setActionLoading(targetId); setError(null);
        try {
            const res = await api.delete<{ ok: boolean }>(`/workspaces/${workspaceId}/members/${targetId}`);
            if (res?.ok) { setMembers((prev) => prev.filter((m) => m.id !== targetId)); setConfirmRemove(null); void refreshChannels(); }
            else setError("Remove failed.");
        } catch (e: any) { setError(e?.response?.data?.message ?? "Remove request failed."); }
        finally { setActionLoading(null); }
    };

    const filtered = members.filter((m) => { const q = search.toLowerCase(); return (m.display_name ?? m.name).toLowerCase().includes(q) || m.email.toLowerCase().includes(q); });

    if (!open) return null;

    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
                <div className="w-[660px] max-h-[82vh] bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                        <div><h2 className="text-xl font-bold text-gray-900">Manage members</h2>{workspaceName && <p className="text-sm text-gray-500 mt-0.5">{workspaceName}</p>}</div>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition"><X className="w-5 h-5" /></button>
                    </div>
                    {error && <div className="mx-4 mt-3 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg px-3 py-2 text-sm"><AlertCircle className="w-4 h-4 shrink-0" />{error}</div>}
                    <div className="px-6 py-3 border-b border-gray-100">
                        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-sky-200">
                            <Search className="w-4 h-4 text-gray-400 shrink-0" />
                            <input type="text" placeholder="Search members..." value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 text-sm outline-none bg-transparent text-gray-800 placeholder-gray-400" />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto px-4 py-2">
                        {loading ? <div className="flex items-center justify-center py-12 text-gray-400 text-sm">Loading members...</div>
                            : filtered.length === 0 ? <div className="flex items-center justify-center py-12 text-gray-400 text-sm">{search ? "No members match your search." : "No members found."}</div>
                                : filtered.map((member) => <MemberRow key={member.id} member={member} actionLoading={actionLoading === member.id} onRestrict={() => { setError(null); setRestrictTarget(member); }} onLiftAll={() => handleLiftAll(member)} onRemove={() => { setError(null); setConfirmRemove(member); }} />)}
                    </div>
                    <div className="px-6 py-3 border-t border-gray-100 text-xs text-[#313131]">{members.length} member{members.length !== 1 ? "s" : ""} in this workspace</div>
                </div>
            </div>
            {restrictTarget && <RestrictDialog member={restrictTarget} initialFlags={restrictTarget.restriction_flags} actionLoading={actionLoading === restrictTarget.id} onSave={handleRestrictSave} onCancel={() => setRestrictTarget(null)} />}
            {confirmRemove && <ConfirmRemoveDialog member={confirmRemove} workspaceName={workspaceName} actionLoading={actionLoading === confirmRemove.id} onConfirm={handleRemoveConfirmed} onCancel={() => setConfirmRemove(null)} />}
        </>
    );
}
