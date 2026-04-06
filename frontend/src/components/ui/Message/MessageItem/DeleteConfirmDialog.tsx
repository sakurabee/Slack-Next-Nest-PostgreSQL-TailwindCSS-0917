"use client";

import { createPortal } from "react-dom";

type Props = {
    avatarSrc: string;
    creator: string;
    content: string;
    onCancel: () => void;
    onConfirm: () => void;
};

export function DeleteConfirmDialog({ avatarSrc, creator, content, onCancel, onConfirm }: Props) {
    if (typeof window === "undefined") return null;
    return createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40" onMouseDown={(e) => { if (e.target === e.currentTarget) onCancel(); }}>
            <div className="bg-white rounded-xl shadow-2xl w-[440px] max-w-[95vw] overflow-hidden">
                <div className="px-6 pt-5 pb-4 border-b border-gray-200">
                    <h3 className="text-[17px] font-bold text-[#1d1c1d]">Delete message?</h3>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                    <div className="flex items-start gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={avatarSrc} alt="" className="w-8 h-8 rounded object-cover shrink-0 mt-0.5" />
                        <div className="min-w-0">
                            <span className="text-sm font-semibold text-[#1d1c1d]">{creator}</span>
                            <p className="text-sm text-gray-600 mt-0.5 line-clamp-3 whitespace-pre-wrap break-words">{content}</p>
                        </div>
                    </div>
                </div>
                <div className="px-6 py-4">
                    <p className="text-sm text-gray-500 mb-4">This cannot be undone.</p>
                    <div className="flex justify-end gap-3">
                        <button onClick={onCancel} className="px-4 py-2 rounded-md border border-gray-300 text-sm font-medium text-[#1d1c1d] hover:bg-gray-100 transition">Cancel</button>
                        <button onClick={onConfirm} className="px-4 py-2 rounded-md bg-[#e01e5a] hover:bg-[#c41a4e] text-white text-sm font-medium transition">Delete</button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}
