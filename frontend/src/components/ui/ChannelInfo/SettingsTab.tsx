"use client";

type Props = {
    isManager: boolean; settingsMsg: string;
    newName: string; setNewName: (v: string) => void;
    renameLoading: boolean; renameError: string;
    deleteLoading: boolean; clearLoading: boolean;
    onRename: () => void; onDelete: () => void; onClear: () => void;
};

export function SettingsTab({ isManager, settingsMsg, newName, setNewName, renameLoading, renameError, deleteLoading, clearLoading, onRename, onDelete, onClear }: Props) {
    if (!isManager) return <div className="bg-white rounded-xl border border-gray-300 p-4"><p className="text-sm text-gray-500">Only the channel manager can modify settings.</p></div>;

    return (
        <div className="space-y-4">
            {settingsMsg && <p className="text-sm text-green-600 bg-green-50 border border-green-200 rounded px-3 py-2">{settingsMsg}</p>}
            <div className="bg-white rounded-xl border border-gray-300 p-4">
                <p className="text-[16px] font-semibold text-gray-800 mb-2">Rename channel</p>
                <div className="flex justify-between">
                    <input type="text" placeholder="New channel name" value={newName} onChange={(e) => setNewName(e.target.value)} className="min-w-100 border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400" />
                    <button disabled={renameLoading || !newName.trim()} onClick={onRename} className="w-15 cursor-pointer py-1.5 font-bold text-blue-300 hover:underline hover:text-blue-700">{renameLoading ? "..." : "Save"}</button>
                </div>
                {renameError && <p className="text-xs text-red-500 mt-1">{renameError}</p>}
            </div>
            <div className="bg-white rounded-xl border border-gray-300 p-4">
                <p className="text-[16px] font-semibold text-gray-800 mb-1">Delete all messages</p>
                <div className="flex justify-between items-center">
                    <p className="max-w-[55%] text-xs text-gray-500 mb-3">Permanently delete every message in this channel. This cannot be undone.</p>
                    <button disabled={clearLoading} onClick={onClear} className="w-15 cursor-pointer h-9 font-bold text-blue-300 hover:underline hover:text-blue-700">{clearLoading ? "..." : "Delete"}</button>
                </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-300 p-4">
                <p className="text-[16px] font-semibold text-gray-800 mb-1">Delete channel</p>
                <div className="flex justify-between items-center">
                    <p className="text-xs text-gray-500 mb-3">Permanently delete this channel and all its messages.</p>
                    <button disabled={deleteLoading} onClick={onDelete} className="w-15 cursor-pointer h-9 font-bold text-blue-300 hover:underline hover:text-blue-700">{deleteLoading ? "..." : "Delete"}</button>
                </div>
            </div>
        </div>
    );
}
