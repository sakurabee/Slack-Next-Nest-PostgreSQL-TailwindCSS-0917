"use client";

import { useEffect, useRef, useState } from "react";
import { X, Upload, Trash2, AlertCircle, Pencil } from "lucide-react";
import { api } from "@/services/api";
import { resolveMediaUrl } from "@/lib/utils";
import { getApiBaseUrl } from "@/config/publicBackend";

type Props = {
    open: boolean;
    onClose: () => void;
    workspaceId: number | undefined;
    workspaceName: string | undefined;
    workspaceAvatar: string | null | undefined;
    onUpdated: (name: string, avatar: string | null) => void;
    onDeleted: () => void;
};

export default function EditWorkspaceModal({
    open,
    onClose,
    workspaceId,
    workspaceName,
    workspaceAvatar,
    onUpdated,
    onDeleted,
}: Props) {
    const [name, setName] = useState("");
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (open) {
            setName(workspaceName ?? "");
            setAvatarPreview(workspaceAvatar ? resolveMediaUrl(workspaceAvatar) ?? null : null);
            setAvatarFile(null);
            setError(null);
            setConfirmDelete(false);
        }
    }, [open, workspaceName, workspaceAvatar]);

    useEffect(() => {
        if (!open) return;
        const h = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return;
            if (confirmDelete) { setConfirmDelete(false); return; }
            onClose();
        };
        document.addEventListener("keydown", h);
        return () => document.removeEventListener("keydown", h);
    }, [open, onClose, confirmDelete]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setAvatarFile(file);
        setAvatarPreview(URL.createObjectURL(file));
    };

    const handleSave = async () => {
        if (!workspaceId) return;
        if (!name.trim()) { setError("Workspace name cannot be empty."); return; }
        setSaving(true); setError(null);
        try {
            const formData = new FormData();
            formData.append("name", name.trim());
            if (avatarFile) formData.append("avatar", avatarFile);

            // Use fetch directly for multipart
            const token = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;
            const res = await fetch(`${getApiBaseUrl()}/workspaces/${workspaceId}/edit`, {
                method: "PATCH",
                headers: token ? { Authorization: `Bearer ${token}` } : {},
                body: formData,
            });
            const data = await res.json();
            if (data?.ok) {
                onUpdated(data.workspace.name, data.workspace.avatar ?? null);
                onClose();
            } else {
                setError(data?.error ?? "Failed to save changes.");
            }
        } catch (e: any) {
            setError(e?.message ?? "Request failed.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!workspaceId) return;
        setDeleting(true); setError(null);
        try {
            const res = await api.delete<{ ok: boolean }>(`/workspaces/${workspaceId}`);
            if (res?.ok) {
                onDeleted();
            } else {
                setError((res as any)?.error ?? "Failed to delete workspace.");
                setConfirmDelete(false);
            }
        } catch (e: any) {
            setError(e?.message ?? "Request failed.");
            setConfirmDelete(false);
        } finally {
            setDeleting(false);
        }
    };

    if (!open) return null;

    return (
        <>
            {/* Main modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
                <div className="w-[500px] bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                        <h2 className="text-xl font-bold text-gray-900">Edit workspace</h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="px-6 py-5 flex flex-col gap-5">
                        {error && (
                            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg px-3 py-2 text-sm">
                                <AlertCircle className="w-4 h-4 shrink-0" />{error}
                            </div>
                        )}

                        {/* Avatar */}
                        <div className="flex items-center gap-4">
                            <div className="relative w-16 h-16 shrink-0">
                                {avatarPreview ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={avatarPreview} alt="workspace"
                                        className="w-16 h-16 rounded-xl object-cover border border-gray-200" />
                                ) : (
                                    <div className="w-16 h-16 rounded-xl bg-[#4a154b] flex items-center justify-center text-white text-2xl font-bold">
                                        {name.charAt(0).toUpperCase() || "W"}
                                    </div>
                                )}
                                <button type="button" onClick={() => fileInputRef.current?.click()}
                                    className="absolute -bottom-1.5 -right-1.5 w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center shadow hover:bg-gray-50 transition">
                                    <Pencil className="w-3 h-3 text-gray-600" />
                                </button>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-800">Workspace icon</p>
                                <button type="button" onClick={() => fileInputRef.current?.click()}
                                    className="mt-1 flex items-center gap-1.5 text-sm text-[#1264a3] hover:underline">
                                    <Upload className="w-3.5 h-3.5" /> Upload image
                                </button>
                                <p className="text-xs text-gray-400 mt-0.5">PNG, JPG, GIF up to 5MB</p>
                            </div>
                            <input ref={fileInputRef} type="file" accept="image/*" className="hidden"
                                onChange={handleFileChange} />
                        </div>

                        {/* Name */}
                        <div>
                            <label className="text-sm font-semibold text-gray-700 block mb-1.5">
                                Workspace name
                            </label>
                            <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                                maxLength={100}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-[#036eac]/30 focus:border-[#036eac] transition"
                                placeholder="e.g. My Workspace" />
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between pt-1">
                            <button type="button" onClick={() => setConfirmDelete(true)}
                                className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 transition">
                                <Trash2 className="w-4 h-4" /> Delete workspace
                            </button>
                            <div className="flex gap-3">
                                <button type="button" onClick={onClose}
                                    className="px-4 py-2 font-bold rounded-lg border border-gray-300 text-gray-800 hover:bg-gray-100 transition">
                                    Cancel
                                </button>
                                <button type="button" onClick={handleSave} disabled={saving}
                                    className="px-4 py-2 text-sm font-bold rounded-lg bg-[#4a154b] text-white hover:bg-[#611f69] transition disabled:opacity-50 cursor-pointer">
                                    {saving ? "Saving..." : "Save changes"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Confirm delete dialog */}
            {confirmDelete && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40"
                    onClick={(e) => { if (e.target === e.currentTarget) setConfirmDelete(false); }}>
                    <div className="bg-white rounded-xl shadow-2xl p-6 w-[420px] flex flex-col gap-4">
                        <h3 className="text-lg font-bold text-gray-900">Delete workspace?</h3>
                        <p className="text-sm text-gray-600">
                            This will permanently delete <span className="font-semibold">{workspaceName}</span> and
                            all its channels, messages, and member data. This action cannot be undone.
                        </p>
                        <p className="text-sm text-red-700 bg-red-50 rounded-lg px-3 py-2">
                            All members will be immediately logged out of this workspace.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button type="button" onClick={() => setConfirmDelete(false)}
                                className="px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition">
                                Cancel
                            </button>
                            <button type="button" onClick={handleDelete} disabled={deleting}
                                className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-900 transition disabled:opacity-50 cursor-pointer">
                                {deleting ? "Deleting..." : "Delete workspace"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
