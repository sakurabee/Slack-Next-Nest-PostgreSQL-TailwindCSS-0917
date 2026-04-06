"use client";

type Props = {
    editContent: string;
    onChange: (v: string) => void;
    onSave: () => void;
    onCancel: () => void;
    editInputRef: React.RefObject<HTMLTextAreaElement | null>;
};

export function MessageEditForm({ editContent, onChange, onSave, onCancel, editInputRef }: Props) {
    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onSave(); }
        if (e.key === "Escape") onCancel();
    };

    return (
        <div className="mt-1">
            <textarea
                ref={editInputRef}
                value={editContent}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={2}
                className="w-full border border-[#1264a3] rounded px-3 py-2 text-sm resize-none outline-none focus:ring-1 focus:ring-[#1264a3] bg-white text-[#1d1c1d]"
            />
            <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                <span>Press <kbd className="bg-gray-100 border border-gray-300 rounded px-1">Enter</kbd> to save, <kbd className="bg-gray-100 border border-gray-300 rounded px-1">Esc</kbd> to cancel</span>
                <div className="ml-auto flex gap-2">
                    <button onClick={onCancel} className="px-3 py-1 rounded border border-gray-300 hover:bg-gray-100 text-[#1d1c1d] cursor-pointer">Cancel</button>
                    <button onClick={onSave} className="px-3 py-1 rounded bg-[#007a5a] hover:bg-[#006649] text-white font-medium cursor-pointer">Save</button>
                </div>
            </div>
        </div>
    );
}
