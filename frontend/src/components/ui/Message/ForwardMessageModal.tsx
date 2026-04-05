"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { X, ChevronDown, Clock, Calendar } from "lucide-react";
import { useChannel } from "@/hooks/useChannel";
import type { Channel, ChannelMember } from "@/providers/channelProvider";
import { useAuth } from "@/hooks/useAuth";
import { useSocket } from "@/providers/socketProvider";
import { resolveMediaUrl } from "@/lib/utils";
import { api } from "@/services/api";
import ForwardNoteEditor, { type ForwardNoteEditorHandle } from "./ForwardNoteEditor";

// ── Types ────────────────────────────────────────────────────────────────────

type ForwardTarget =
    | { kind: "channel"; channel: Channel }
    | { kind: "peer"; peer: ChannelMember };

type ScheduleOption = { label: string; offsetMs: number | null };

const SCHEDULE_OPTIONS: ScheduleOption[] = [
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

function computeSendAt(option: ScheduleOption, customDate: string, customTime: string): Date | null {
    if (option.offsetMs === 0) return null;
    if (option.label === "In 1 hour") return new Date(Date.now() + 60 * 60 * 1000);
    if (option.label === "Tomorrow at 9:00 AM") return nextWeekdayAt9(1);
    if (option.label === "Monday at 9:00 AM") {
        const day = new Date().getDay();
        return nextWeekdayAt9((8 - day) % 7 || 7);
    }
    if (option.label === "Custom time" && customDate && customTime) {
        return new Date(`${customDate}T${customTime}`);
    }
    return null;
}

// ── Props ────────────────────────────────────────────────────────────────────

type Props = {
    open: boolean;
    onClose: () => void;
    messageContent: string;
    senderName: string;
};

// ── Component ────────────────────────────────────────────────────────────────

export default function ForwardMessageModal({ open, onClose, messageContent, senderName }: Props) {
    const { channels, peers, currentWorkspaceId } = useChannel();
    const { socket } = useSocket();

    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState<ForwardTarget | null>(null);
    const [showDropdown, setShowDropdown] = useState(false);
    const [showScheduleMenu, setShowScheduleMenu] = useState(false);
    // Custom time sub-modal — opening it does NOT reset the parent state
    const [showCustomTime, setShowCustomTime] = useState(false);
    const [scheduleOption, setScheduleOption] = useState<ScheduleOption>(SCHEDULE_OPTIONS[0]);
    const [customDate, setCustomDate] = useState(() => new Date().toISOString().slice(0, 10));
    const [customTime, setCustomTime] = useState("17:00");
    const [sending, setSending] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const searchRef = useRef<HTMLInputElement>(null);
    const editorRef = useRef<ForwardNoteEditorHandle>(null);

    // Reset only when the modal first opens (not when sub-modal opens/closes)
    const prevOpen = useRef(false);
    useEffect(() => {
        if (open && !prevOpen.current) {
            setSearch(""); setSelected(null); setError(null); setSuccess(null);
            setScheduleOption(SCHEDULE_OPTIONS[0]); setShowScheduleMenu(false);
            editorRef.current?.clear();
            setTimeout(() => searchRef.current?.focus(), 50);
        }
        prevOpen.current = open;
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const h = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return;
            if (showCustomTime) { setShowCustomTime(false); return; }
            if (showScheduleMenu) { setShowScheduleMenu(false); return; }
            onClose();
        };
        document.addEventListener("keydown", h);
        return () => document.removeEventListener("keydown", h);
    }, [open, onClose, showCustomTime, showScheduleMenu]);

    // Close dropdown on outside click
    useEffect(() => {
        if (!showDropdown) return;
        const h = (e: MouseEvent) => {
            const target = e.target as Node;
            if (searchRef.current && !searchRef.current.closest("[data-picker]")?.contains(target)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener("mousedown", h);
        return () => document.removeEventListener("mousedown", h);
    }, [showDropdown]);

    const publicChannels = channels.filter((c) => !c.isDM);

    const filtered = search.trim()
        ? [
            ...publicChannels.filter((c) => c.displayName.toLowerCase().includes(search.toLowerCase())),
            ...peers.filter((p) => (p.display_name ?? p.name).toLowerCase().includes(search.toLowerCase())),
        ]
        : [...publicChannels, ...peers];

    const handleSelectChannel = (ch: Channel) => {
        setSelected({ kind: "channel", channel: ch });
        setSearch(""); setShowDropdown(false);
    };

    const handleSelectPeer = (peer: ChannelMember) => {
        setSelected({ kind: "peer", peer });
        setSearch(""); setShowDropdown(false);
    };

    const getOrCreateDmChannel = useCallback(async (peerId: number): Promise<number | null> => {
        if (!currentWorkspaceId) return null;
        try {
            const res = await api.post<{ ok: boolean; channel?: { id: number } }>(
                "/channel/dm",
                { peer_user_id: peerId, workspace_id: currentWorkspaceId }
            );
            return res?.channel?.id ?? null;
        } catch { return null; }
    }, [currentWorkspaceId]);

    const handleSend = async () => {
        if (!selected || !socket) return;
        const note = editorRef.current?.getValue() ?? "";
        setSending(true); setError(null); setSuccess(null);

        try {
            let channelId: number | null = null;
            if (selected.kind === "channel") {
                channelId = selected.channel.id;
            } else {
                channelId = await getOrCreateDmChannel(selected.peer.id);
            }
            if (!channelId) { setError("Could not resolve target channel."); setSending(false); return; }

            const sendAt = computeSendAt(scheduleOption, customDate, customTime);
            const isScheduled = sendAt !== null && sendAt > new Date();

            const payload = {
                channel_id: channelId,
                content: note,
                forwarded_content: messageContent,
                forwarded_from: senderName,
                send_at: isScheduled ? sendAt!.toISOString() : undefined,
            };

            if (isScheduled) {
                const res = await api.post("/messages/forward", payload);
                if (res?.ok) {
                    setSuccess(`Scheduled for ${sendAt!.toLocaleString()}`);
                    setTimeout(onClose, 1800);
                } else {
                    setError(res?.error ?? "Failed to schedule.");
                }
            } else {
                socket.emit("FORWARD_MESSAGE", payload);
                // Also join the target channel room so we receive the broadcast
                socket.emit("MESSAGE_GET", { channel_id: channelId });
                setSuccess("Forwarded!");
                setTimeout(onClose, 800);
            }
        } catch (e: any) {
            setError(e?.message ?? "Failed to forward.");
        } finally {
            setSending(false);
        }
    };

    if (!open) return null;

    const selectedLabel = selected
        ? selected.kind === "channel"
            ? selected.channel.displayName
            : selected.peer.display_name ?? selected.peer.name
        : null;

    const selectedAvatar = selected?.kind === "peer"
        ? resolveMediaUrl(selected.peer.avatar ?? undefined) ?? "/sidebar/init-avatar.png"
        : null;

    const isScheduled = scheduleOption.offsetMs !== 0;

    return (
        <>
            {/* Main modal — always mounted while open so editor state is preserved */}
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
                <div className="w-[540px] bg-white rounded-xl shadow-2xl flex flex-col overflow-visible">

                    {/* Header */}
                    <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
                        <h2 className="text-lg font-bold text-gray-900">Forward this message</h2>
                        <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-700 transition">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="px-5 py-4 flex flex-col gap-3">

                        {/* ── Recipient picker ── */}
                        <div className="relative" data-picker>
                            <div className={`flex items-center gap-2 border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#1264a3] transition ${error && !selected ? "border-red-400" : "border-gray-300"}`}>
                                {selected && (
                                    <span className="flex items-center gap-1.5 bg-[#e8f0fe] text-[#1264a3] text-sm font-medium px-2 py-0.5 rounded-full shrink-0">
                                        {selectedAvatar && (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img src={selectedAvatar} alt="" className="w-4 h-4 rounded-full object-cover" />
                                        )}
                                        {selectedLabel}
                                        <button type="button"
                                            onClick={() => { setSelected(null); setSearch(""); }}
                                            className="ml-1 text-[#1264a3] hover:text-blue-800">
                                            <X className="w-3 h-3" />
                                        </button>
                                    </span>
                                )}
                                <input
                                    ref={searchRef}
                                    type="text"
                                    placeholder={selected ? "" : "Add by name or channel"}
                                    value={search}
                                    onChange={(e) => { setSearch(e.target.value); setShowDropdown(true); }}
                                    onFocus={() => setShowDropdown(true)}
                                    className="flex-1 text-sm outline-none bg-transparent text-gray-800 placeholder-gray-400 min-w-0"
                                />
                            </div>

                            {showDropdown && !selected && (
                                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-[100] max-h-52 overflow-y-auto">
                                    {filtered.length === 0 ? (
                                        <p className="px-3 py-3 text-sm text-gray-400">No results</p>
                                    ) : (
                                        <>
                                            {filtered.filter((f): f is Channel => "isDM" in f && !f.isDM).map((ch) => (
                                                <button key={`ch-${ch.id}`} type="button"
                                                    onClick={() => handleSelectChannel(ch)}
                                                    className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-sm text-gray-800">
                                                    <span className="text-gray-500 font-medium">#</span>
                                                    {ch.displayName}
                                                </button>
                                            ))}
                                            {filtered.filter((f): f is ChannelMember => "email" in f).map((peer) => (
                                                <button key={`peer-${peer.id}`} type="button"
                                                    onClick={() => handleSelectPeer(peer)}
                                                    className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-sm text-gray-800">
                                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                                    <img src={resolveMediaUrl(peer.avatar ?? undefined) ?? "/sidebar/init-avatar.png"}
                                                        alt="" className="w-5 h-5 rounded-full object-cover" />
                                                    <span>{peer.display_name ?? peer.name}</span>
                                                    <span className="text-gray-400 text-xs ml-auto truncate max-w-[140px]">{peer.email}</span>
                                                </button>
                                            ))}
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* ── Note editor (real MessageInput editor) ── */}
                        <ForwardNoteEditor ref={editorRef} />

                        {/* ── Forwarded message preview ── */}
                        <div className="border border-gray-200 rounded-lg px-3 py-2.5 bg-gray-50">
                            <div className="flex items-center gap-2 mb-1">
                                <div className="w-5 h-5 rounded-full bg-gray-300 shrink-0 flex items-center justify-center text-[10px] text-white font-bold">
                                    {senderName.charAt(0).toUpperCase()}
                                </div>
                                <span className="text-xs font-semibold text-gray-700">{senderName}</span>
                            </div>
                            <p className="text-sm text-gray-700 line-clamp-4 whitespace-pre-wrap">{messageContent}</p>
                        </div>

                        {/* Error / success */}
                        {error && <p className="text-xs text-red-600">{error}</p>}
                        {success && <p className="text-xs text-green-600 font-medium">{success}</p>}

                        {/* ── Footer ── */}
                        <div className="flex items-center justify-between pt-1">
                            <button type="button"
                                onClick={() => navigator.clipboard?.writeText(messageContent)}
                                className="text-sm text-gray-700 border border-gray-300 rounded-lg px-4 py-1.5 hover:bg-gray-50 transition">
                                Copy Link
                            </button>

                            {/* Split Forward / ▾ button */}
                            <div className="relative flex items-center">
                                <button type="button" onClick={handleSend}
                                    disabled={!selected || sending}
                                    className="flex items-center gap-1.5 px-5 py-1.5 rounded-l-lg bg-[#007a5a] hover:bg-[#006649] text-white text-sm font-semibold transition disabled:opacity-50 cursor-pointer">
                                    {sending ? "Sending..." : isScheduled ? "Schedule" : "Forward"}
                                </button>
                                <button type="button"
                                    onClick={() => setShowScheduleMenu((v) => !v)}
                                    className="flex items-center justify-center w-8 py-1.5 rounded-r-lg bg-[#007a5a] hover:bg-[#006649] text-white border-l border-white/20 transition cursor-pointer">
                                    <ChevronDown className="w-4 h-4" />
                                </button>

                                {/* Schedule dropdown */}
                                {showScheduleMenu && (
                                    <div className="absolute bottom-full right-0 mb-1 bg-white border border-gray-200 rounded-lg shadow-xl z-[200] w-52 overflow-hidden">
                                        <p className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">Schedule message</p>
                                        {SCHEDULE_OPTIONS.filter((o) => o.offsetMs !== 0).map((opt) => (
                                            <button key={opt.label} type="button"
                                                onClick={() => {
                                                    if (opt.label === "Custom time") {
                                                        setShowCustomTime(true);
                                                        setShowScheduleMenu(false);
                                                    } else {
                                                        setScheduleOption(opt);
                                                        setShowScheduleMenu(false);
                                                    }
                                                }}
                                                className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition ${scheduleOption.label === opt.label ? "text-[#007a5a] font-semibold" : "text-gray-700"}`}>
                                                {opt.label}
                                            </button>
                                        ))}
                                        <div className="border-t border-gray-100" />
                                        <button type="button"
                                            onClick={() => { setScheduleOption(SCHEDULE_OPTIONS[0]); setShowScheduleMenu(false); }}
                                            className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition">
                                            Send now
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Scheduled label */}
                        {isScheduled && (
                            <p className="text-xs text-gray-500 text-right flex items-center justify-end gap-1">
                                <Clock className="w-3 h-3" />
                                Scheduled: {scheduleOption.label}
                                {scheduleOption.label === "Custom time" && customDate && customTime && (
                                    <span className="ml-1">({customDate} {customTime})</span>
                                )}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Custom time picker — rendered on top, parent modal stays mounted ── */}
            {showCustomTime && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40"
                    onClick={(e) => { if (e.target === e.currentTarget) setShowCustomTime(false); }}>
                    <div className="bg-white rounded-xl shadow-2xl p-6 w-[420px] flex flex-col gap-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">Schedule message</h3>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    Time zone: {Intl.DateTimeFormat().resolvedOptions().timeZone}
                                </p>
                            </div>
                            <button type="button" onClick={() => setShowCustomTime(false)} className="text-gray-400 hover:text-gray-700">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex gap-3">
                            <div className="flex-1">
                                <label className="text-xs font-semibold text-gray-600 block mb-1">Date</label>
                                <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#007a5a]">
                                    <Calendar className="w-4 h-4 text-gray-400 shrink-0" />
                                    <input type="date" value={customDate}
                                        onChange={(e) => setCustomDate(e.target.value)}
                                        min={new Date().toISOString().slice(0, 10)}
                                        className="flex-1 text-sm outline-none text-gray-800" />
                                </div>
                            </div>
                            <div className="flex-1">
                                <label className="text-xs font-semibold text-gray-600 block mb-1">Time</label>
                                <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#007a5a]">
                                    <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                                    <input type="time" value={customTime}
                                        onChange={(e) => setCustomTime(e.target.value)}
                                        className="flex-1 text-sm outline-none text-gray-800" />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3">
                            <button type="button" onClick={() => setShowCustomTime(false)}
                                className="px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition">
                                Cancel
                            </button>
                            <button type="button"
                                onClick={() => {
                                    setScheduleOption({ label: "Custom time", offsetMs: null });
                                    setShowCustomTime(false);
                                }}
                                className="px-4 py-2 text-sm rounded-lg bg-[#007a5a] text-white hover:bg-[#006649] transition cursor-pointer">
                                Schedule Message
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
