"use client";

type Props = { workspaceName?: string; deleting: boolean; onConfirm: () => void; onCancel: () => void };

export function DeleteWorkspaceDialog({ workspaceName, deleting, onConfirm, onCancel }: Props) {
    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40" onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}>
            <div className="bg-white rounded-xl shadow-2xl p-6 w-[420px] flex flex-col gap-4">
                <h3 className="text-lg font-bold text-gray-900">Delete workspace?</h3>
                <p className="text-sm text-gray-600">This will permanently delete <span className="font-semibold">{workspaceName}</span> and all its channels, messages, and member data. This action cannot be undone.</p>
                <p className="text-sm text-red-700 bg-red-50 rounded-lg px-3 py-2">All members will be immediately logged out of this workspace.</p>
                <div className="flex justify-end gap-3">
                    <button type="button" onClick={onCancel} className="px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition">Cancel</button>
                    <button type="button" onClick={onConfirm} disabled={deleting} className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-900 transition disabled:opacity-50 cursor-pointer">{deleting ? "Deleting..." : "Delete workspace"}</button>
                </div>
            </div>
        </div>
    );
}
