"use client";

import { X, Calendar, Clock } from "lucide-react";

type Props = {
    customDate: string; customTime: string;
    onDateChange: (v: string) => void; onTimeChange: (v: string) => void;
    onConfirm: () => void; onCancel: () => void;
};

export function CustomTimePicker({ customDate, customTime, onDateChange, onTimeChange, onConfirm, onCancel }: Props) {
    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40" onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}>
            <div className="bg-white rounded-xl shadow-2xl p-6 w-[420px] flex flex-col gap-5">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">Schedule message</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Time zone: {Intl.DateTimeFormat().resolvedOptions().timeZone}</p>
                    </div>
                    <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-700"><X className="w-5 h-5" /></button>
                </div>
                <div className="flex gap-3">
                    <div className="flex-1">
                        <label className="text-xs font-semibold text-gray-600 block mb-1">Date</label>
                        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#007a5a]">
                            <Calendar className="w-4 h-4 text-gray-400 shrink-0" />
                            <input type="date" value={customDate} onChange={(e) => onDateChange(e.target.value)} min={new Date().toISOString().slice(0, 10)} className="flex-1 text-sm outline-none text-gray-800" />
                        </div>
                    </div>
                    <div className="flex-1">
                        <label className="text-xs font-semibold text-gray-600 block mb-1">Time</label>
                        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#007a5a]">
                            <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                            <input type="time" value={customTime} onChange={(e) => onTimeChange(e.target.value)} className="flex-1 text-sm outline-none text-gray-800" />
                        </div>
                    </div>
                </div>
                <div className="flex justify-end gap-3">
                    <button type="button" onClick={onCancel} className="px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition">Cancel</button>
                    <button type="button" onClick={onConfirm} className="px-4 py-2 text-sm rounded-lg bg-[#007a5a] text-white hover:bg-[#006649] transition cursor-pointer">Schedule Message</button>
                </div>
            </div>
        </div>
    );
}
