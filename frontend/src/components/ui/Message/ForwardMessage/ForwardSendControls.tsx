"use client";

import { ChevronDown, Clock } from "lucide-react";
import { SCHEDULE_OPTIONS, ScheduleOption } from "./forwardUtils";

interface Props {
    selected: boolean;
    sending: boolean;
    scheduleOption: ScheduleOption;
    customDate: string;
    customTime: string;
    showScheduleMenu: boolean;
    onSend: () => void;
    onToggleScheduleMenu: () => void;
    onSelectSchedule: (opt: ScheduleOption) => void;
    onShowCustomTime: () => void;
    onCopyLink: () => void;
}

export function ForwardSendControls({ selected, sending, scheduleOption, customDate, customTime, showScheduleMenu, onSend, onToggleScheduleMenu, onSelectSchedule, onShowCustomTime, onCopyLink }: Props) {
    const isScheduled = scheduleOption.offsetMs !== 0;

    return (
        <>
            <div className="flex items-center justify-between pt-1">
                <button type="button" onClick={onCopyLink} className="text-sm text-gray-700 border border-gray-300 rounded-lg px-4 py-1.5 hover:bg-gray-50 transition">Copy Link</button>
                <div className="relative flex items-center">
                    <button type="button" onClick={onSend} disabled={!selected || sending}
                        className="flex items-center gap-1.5 px-5 py-1.5 rounded-l-lg bg-[#007a5a] hover:bg-[#006649] text-white text-sm font-semibold transition disabled:opacity-50 cursor-pointer">
                        {sending ? "Sending..." : isScheduled ? "Schedule" : "Forward"}
                    </button>
                    <button type="button" onClick={onToggleScheduleMenu}
                        className="flex items-center justify-center w-8 py-1.5 rounded-r-lg bg-[#007a5a] hover:bg-[#006649] text-white border-l border-white/20 transition cursor-pointer">
                        <ChevronDown className="w-4 h-4" />
                    </button>
                    {showScheduleMenu && (
                        <div className="absolute bottom-full right-0 mb-1 bg-white border border-gray-200 rounded-lg shadow-xl z-[200] w-52 overflow-hidden">
                            <p className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">Schedule message</p>
                            {SCHEDULE_OPTIONS.filter((o) => o.offsetMs !== 0).map((opt) => (
                                <button key={opt.label} type="button"
                                    onClick={() => opt.label === "Custom time" ? onShowCustomTime() : onSelectSchedule(opt)}
                                    className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition ${scheduleOption.label === opt.label ? "text-[#007a5a] font-semibold" : "text-gray-700"}`}>
                                    {opt.label}
                                </button>
                            ))}
                            <div className="border-t border-gray-100" />
                            <button type="button" onClick={() => onSelectSchedule(SCHEDULE_OPTIONS[0])} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition">Send now</button>
                        </div>
                    )}
                </div>
            </div>
            {isScheduled && (
                <p className="text-xs text-gray-500 text-right flex items-center justify-end gap-1">
                    <Clock className="w-3 h-3" />Scheduled: {scheduleOption.label}
                    {scheduleOption.label === "Custom time" && customDate && customTime && <span className="ml-1">({customDate} {customTime})</span>}
                </p>
            )}
        </>
    );
}
