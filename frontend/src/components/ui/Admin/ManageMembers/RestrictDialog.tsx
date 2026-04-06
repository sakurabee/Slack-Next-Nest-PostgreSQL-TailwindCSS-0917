"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Member, RF, RESTRICTION_DEFS, DURATION_OPTIONS, hasFlag } from "./memberUtils";

type Props = {
    member: Member;
    initialFlags: number;
    actionLoading: boolean;
    onSave: (flags: number, durationMs: number | null) => void;
    onCancel: () => void;
};

export function RestrictDialog({ member, initialFlags, actionLoading, onSave, onCancel }: Props) {
    const [pendingFlags, setPendingFlags] = useState(initialFlags);
    const [pendingDuration, setPendingDuration] = useState(DURATION_OPTIONS[0]);
    const [showDurationPicker, setShowDurationPicker] = useState(false);

    const toggleFlag = (flag: number) => {
        setPendingFlags((prev) => {
            if (flag === RF.ALL) return prev === RF.ALL ? 0 : RF.ALL;
            const base = hasFlag(prev, RF.ALL) ? 0 : prev;
            return hasFlag(base, flag) ? base & ~flag : base | flag;
        });
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40" onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}>
            <div className="bg-white rounded-xl shadow-2xl p-6 w-[460px] flex flex-col gap-4">
                <div>
                    <h3 className="text-lg font-bold text-gray-900">Set restrictions</h3>
                    <p className="text-sm text-gray-500 mt-0.5">For <span className="font-semibold text-gray-800">{member.display_name ?? member.name}</span></p>
                </div>
                <div className="flex flex-col gap-2">
                    {RESTRICTION_DEFS.map(({ key, label, desc }) => {
                        const flag = RF[key];
                        const checked = key === "ALL" ? pendingFlags === RF.ALL : hasFlag(pendingFlags, RF.ALL) || hasFlag(pendingFlags, flag);
                        const isIndirect = key !== "ALL" && hasFlag(pendingFlags, RF.ALL);
                        return (
                            <label key={key} className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition select-none ${checked ? "border-[#4a154b] bg-[#f5eef6]" : "border-gray-200 hover:bg-gray-50"}`}>
                                <input type="checkbox" checked={checked} disabled={isIndirect} onChange={() => !isIndirect && toggleFlag(flag)} className="mt-0.5 accent-[#4a154b] w-4 h-4 shrink-0 cursor-pointer" />
                                <div>
                                    <p className={`text-sm font-semibold ${checked ? "text-[#4a154b]" : "text-gray-800"}`}>{label}</p>
                                    <p className="text-xs text-gray-500">{desc}</p>
                                </div>
                            </label>
                        );
                    })}
                </div>
                {pendingFlags > 0 && (
                    <div className="relative">
                        <p className="text-sm font-semibold text-gray-700 mb-1.5">Duration</p>
                        <button type="button" onClick={() => setShowDurationPicker((v) => !v)} className="w-full flex items-center justify-between px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-800 hover:bg-gray-50 transition">
                            {pendingDuration.label}
                            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showDurationPicker ? "rotate-180" : ""}`} />
                        </button>
                        {showDurationPicker && (
                            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 overflow-hidden">
                                {DURATION_OPTIONS.map((opt) => (
                                    <button key={opt.label} type="button" onClick={() => { setPendingDuration(opt); setShowDurationPicker(false); }} className={`w-full text-left px-3 py-2 text-sm transition hover:bg-gray-50 ${pendingDuration.label === opt.label ? "text-[#4a154b] font-semibold bg-[#f5eef6]" : "text-gray-700"}`}>{opt.label}</button>
                                ))}
                            </div>
                        )}
                    </div>
                )}
                <div className="flex justify-end gap-3 pt-1">
                    <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-bold rounded-lg border border-gray-300 text-gray-800 hover:bg-gray-100 transition">Cancel</button>
                    <button type="button" onClick={() => onSave(pendingFlags, pendingDuration.ms)} disabled={actionLoading} className="px-4 py-2 text-sm font-bold rounded-lg bg-[#007A5A] text-white hover:bg-[#006b4f] transition disabled:opacity-50 cursor-pointer">
                        {actionLoading ? "Saving..." : pendingFlags === 0 ? "Lift all restrictions" : "Apply restrictions"}
                    </button>
                </div>
            </div>
        </div>
    );
}
