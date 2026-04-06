export type ScheduleOption = { label: string; offsetMs: number | null };

export const SCHEDULE_OPTIONS: ScheduleOption[] = [
    { label: "Send now", offsetMs: 0 },
    { label: "In 1 hour", offsetMs: 60 * 60 * 1000 },
    { label: "Tomorrow at 9:00 AM", offsetMs: null },
    { label: "Monday at 9:00 AM", offsetMs: null },
    { label: "Custom time", offsetMs: null },
];

function nextWeekdayAt9(dayOffset: number): Date {
    const d = new Date();
    d.setDate(d.getDate() + dayOffset);
    d.setHours(9, 0, 0, 0);
    return d;
}

export function computeSendAt(option: ScheduleOption, customDate: string, customTime: string): Date | null {
    if (option.offsetMs === 0) return null;
    if (option.label === "In 1 hour") return new Date(Date.now() + 60 * 60 * 1000);
    if (option.label === "Tomorrow at 9:00 AM") return nextWeekdayAt9(1);
    if (option.label === "Monday at 9:00 AM") { const day = new Date().getDay(); return nextWeekdayAt9((8 - day) % 7 || 7); }
    if (option.label === "Custom time" && customDate && customTime) return new Date(`${customDate}T${customTime}`);
    return null;
}
