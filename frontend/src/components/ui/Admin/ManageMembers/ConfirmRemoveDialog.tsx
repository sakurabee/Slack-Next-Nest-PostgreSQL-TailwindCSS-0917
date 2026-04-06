"use client";

import { Member } from "./memberUtils";

type Props = {
    member: Member;
    workspaceName?: string;
    actionLoading: boolean;
    onConfirm: () => void;
    onCancel: () => void;
};

export function ConfirmRemoveDialog({ member, workspaceName, actionLoading, onConfirm, onCancel }: Props) {
    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40" onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}>
            <div className="bg-white rounded-xl shadow-2xl p-6 w-[420px] flex flex-col gap-4">
                <h3 className="text-lg font-bold text-gray-900">Remove member?</h3>
                <p className="text-sm text-gray-600">
                    <span className="font-semibold">{member.display_name ?? member.name}</span> will be removed from{" "}
                    <span className="font-semibold">{workspaceName ?? "this workspace"}</span> and lose access to all channels.
                </p>
                <p className="text-sm text-amber-700 bg-amber-100 rounded-lg px-3 py-2">
                    Their workspace invitation will also be revoked. They must receive a new invitation to rejoin.
                </p>
                <div className="flex justify-end gap-3">
                    <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-bold text-gray-800 hover:bg-gray-100 rounded-lg border border-gray-300 transition">Cancel</button>
                    <button type="button" onClick={onConfirm} disabled={actionLoading} className="px-4 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700 transition disabled:opacity-50 cursor-pointer">
                        {actionLoading ? "Removing..." : "Remove"}
                    </button>
                </div>
            </div>
        </div>
    );
}
