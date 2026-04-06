"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { X, ChevronDown, Clock } from "lucide-react";
import { useChannel } from "@/hooks/useChannel";
import type { Channel, ChannelMember } from "@/providers/channelProvider";
import { useSocket } from "@/providers/socketProvider";
import { resolveMediaUrl } from "@/lib/utils";
import { api } from "@/services/api";
import ForwardNoteEditor, { type ForwardNoteEditorHandle } from "./ForwardNoteEditor";
import { CustomTimePicker } from "./ForwardMessage/CustomTimePicker";
import { SCHEDULE_OPTIONS, ScheduleOption, computeSendAt } from "./ForwardMessage/forwardUtils";

type ForwardTarget = { kind: "channel"; channel: Channel } | { kind: "peer"; peer: ChannelMember };
type Props = { open: boolean; onClose: () => void; messageContent: string; senderName: string };

export default function ForwardMessageModal({ open, onClose, messageContent, senderName }: Props) {
    const { channels, peers, currentWorkspaceId } = useChannel();
    const { socket } = useSocket();
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState<ForwardTarget | null>(null);
    const [showDropdown, setShowDropdown] = useState(false);
    const [showScheduleMenu, setShowScheduleMenu] = useState(false);
    const [showCustomTime, setShowCustomTime] = useState(false);
    const [scheduleOption, setScheduleOption] = useState<ScheduleOption>(SCHEDULE_OPTIONS[0]);
    const [customDate, setCustomDate] = useState(() => new Date().toISOString().slice(0, 10));
    const [customTime, setCustomTime] = useState("17:00");
    const [sending, setSending] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const searchRef = useRef<HTMLInputElement>(null);
    const editorRef = useRef<ForwardNoteEditorHandle>(null);
    const prevOpen = useRef(false);

    useEffect(() => {
        if (open && !prevOpen.current) { setSearch(""); setSelected(null); setError(null); setSuccess(null); setScheduleOption(SCHEDULE_OPTIONS[0]); setShowScheduleMenu(false); editorRef.current?.clear(); setTimeout(() => searchRef.current?.focus(), 50); }
        prevOpen.current = open;
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const h = (e: KeyboardEvent) => { if (e.key !== "Escape") return; if (showCustomTime) { setShowCustomTime(false); return; } if (showScheduleMenu) { setShowScheduleMenu(false); return; } onClose(); };
        document.addEventListener("keydown", h);
        return () => document.removeEventListener("keydown", h);
    }, [open, onClose, showCustomTime, showScheduleMenu]);

    const publicChannels = channels.filter((c) => !c.isDM);
    const filtered = search.trim()
        ? [...publicChannels.filter((c) => c.displayName.toLowerCase().includes(search.toLowerCase())), ...peers.filter((p) => (p.display_name ?? p.name).toLowerCase().includes(search.toLowerCase()))]
        : [...publicChannels, ...peers];

    const getOrCreateDmChannel = useCallback(async (peerId: number): Promise<number | null> => {
        if (!currentWorkspaceId) return null;
        try { const res = await api.post<{ ok: boolean; channel?: { id: number } }>("/channel/dm", { peer_user_id: peerId, workspace_id: currentWorkspaceId }); return res?.channel?.id ?? null; }
        catch { return null; }
    }, [currentWorkspaceId]);

    const handleSend = async () => {
        if (!selected || !socket) return;
        const note = editorRef.current?.getValue() ?? "";
        setSending(true); setError(null); setSuccess(null);
        try {
            let channelId: number | null = selected.kind === "channel" ? selected.channel.id : await getOrCreateDmChannel(selected.peer.id);
            if (!channelId) { setError("Could not resolve target channel."); setSending(false); return; }
            const sendAt = computeSendAt(scheduleOption, customDate, customTime);
            const isScheduled = sendAt !== null && sendAt > new Date();
            const payload = { channel_id: channelId, content: note, forwarded_content: messageContent, forwarded_from: senderName, send_at: isScheduled ? sendAt!.toISOString() : undefined };
            if (isScheduled) {
                const res = await api.post("/messages/forward", payload);
                if (res?.ok) { setSuccess(`Scheduled for ${sendAt!.toLocaleString()}`); setTimeout(onClose, 1800); }
                else setError(res?.error ?? "Failed to schedule.");
            } else {
                socket.emit("FORWARD_MESSAGE", payload); socket.emit("MESSAGE_GET", { channel_id: channelId });
                setSuccess("Forwarded!"); setTimeout(onClose, 800);
            }
        } catch (e: any) { setError(e?.message ?? "Failed to forward."); }
        finally { setSending(false); }
    };

    if (!open) return null;
    const selectedLabel = selected ? (selected.kind === "channel" ? selected.channel.displayName : selected.peer.display_name ?? selected.peer.name) : null;
    const selectedAvatar = selected?.kind === "peer" ? resolveMediaUrl(selected.peer.avatar ?? undefined) ?? "/sidebar/init-avatar.png" : null;
    const isScheduled = scheduleOption.offsetMs !== 0;

    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
                <div className="w-[540px] bg-white rounded-xl shadow-2xl flex flex-col overflow-visible">
                    <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
                        <h2 className="text-lg font-bold text-gray-900">Forward this message</h2>
                        <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-700 transition"><X className="w-5 h-5" /></button>
                    </div>
                    <div className="px-5 py-4 flex flex-col gap-3">
                        <div className="relative" data-picker>
                            <div className={`flex items-center gap-2 border rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#1264a3] transition ${error && !selected ? "border-red-400" : "border-gray-300"}`}>
                                {selected && (
                                    <span className="flex items-center gap-1.5 bg-[#e8f0fe] text-[#1264a3] text-sm font-medium px-2 py-0.5 rounded-full shrink-0">
                                        {selectedAvatar && <img src={selectedAvatar} alt="" className="w-4 h-4 rounded-full object-cover" />}
                                        {selectedLabel}
                                        <button type="button" onClick={() => { setSelected(null); setSearch(""); }} className="ml-1 text-[#1264a3] hover:text-blue-800"><X className="w-3 h-3" /></button>
                                    </span>
                                )}
                                <input ref={searchRef} type="text" placeholder={selected ? "" : "Add by name or channel"} value={search} onChange={(e) => { setSearch(e.target.value); setShowDropdown(true); }} onFocus={() => setShowDropdown(true)} className="flex-1 text-sm outline-none bg-transparent text-gray-800 placeholder-gray-400 min-w-0" />
                            </div>
                            {showDropdown && !selected && (
                                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-[100] max-h-52 overflow-y-auto">
                                    {filtered.length === 0 ? <p className="px-3 py-3 text-sm text-gray-400">No results</p> : (
                                        <>
                                            {filtered.filter((f): f is Channel => "isDM" in f && !(f as Channel).isDM).map((ch) => (
                                                <button key={`ch-${ch.id}`} type="button" onClick={() => { setSelected({ kind: "channel", channel: ch }); setSearch(""); setShowDropdown(false); }} className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-sm text-gray-800"><span className="text-gray-500 font-medium">#</span>{ch.displayName}</button>
                                            ))}
                                            {filtered.filter((f): f is ChannelMember => "email" in f).map((peer) => (
                                                <button key={`peer-${peer.id}`} type="button" onClick={() => { setSelected({ kind: "peer", peer }); setSearch(""); setShowDropdown(false); }} className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-sm text-gray-800">
                                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                                    <img src={resolveMediaUrl(peer.avatar ?? undefined) ?? "/sidebar/init-avatar.png"} alt="" className="w-5 h-5 rounded-full object-cover" />
                                                    <span>{peer.display_name ?? peer.name}</span>
                                                    <span className="text-gray-400 text-xs ml-auto truncate max-w-[140px]">{peer.email}</span>
                                                </button>
                                            ))}
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                        <ForwardNoteEditor ref={editorRef} />
                        <div className="border border-gray-200 rounded-lg px-3 py-2.5 bg-gray-50">
                            <div className="flex items-center gap-2 mb-1">
                                <div className="w-5 h-5 rounded-full bg-gray-300 shrink-0 flex items-center justify-center text-[10px] text-white font-bold">{senderName.charAt(0).toUpperCase()}</div>
                                <span className="text-xs font-semibold text-gray-700">{senderName}</span>
                            </div>
                            <p className="text-sm text-gray-700 line-clamp-4 whitespace-pre-wrap">{messageContent}</p>
                        </div>
                        {error && <p className="text-xs text-red-600">{error}</p>}
                        {success && <p className="text-xs text-green-600 font-medium">{success}</p>}
                        <div className="flex items-center justify-between pt-1">
                            <button type="button" onClick={() => navigator.clipboard?.writeText(messageContent)} className="text-sm text-gray-700 border border-gray-300 rounded-lg px-4 py-1.5 hover:bg-gray-50 transition">Copy Link</button>
                            <div className="relative flex items-center">
                                <button type="button" onClick={handleSend} disabled={!selected || sending} className="flex items-center gap-1.5 px-5 py-1.5 rounded-l-lg bg-[#007a5a] hover:bg-[#006649] text-white text-sm font-semibold transition disabled:opacity-50 cursor-pointer">{sending ? "Sending..." : isScheduled ? "Schedule" : "Forward"}</button>
                                <button type="button" onClick={() => setShowScheduleMenu((v) => !v)} className="flex items-center justify-center w-8 py-1.5 rounded-r-lg bg-[#007a5a] hover:bg-[#006649] text-white border-l border-white/20 transition cursor-pointer"><ChevronDown className="w-4 h-4" /></button>
                                {showScheduleMenu && (
                                    <div className="absolute bottom-full right-0 mb-1 bg-white border border-gray-200 rounded-lg shadow-xl z-[200] w-52 overflow-hidden">
                                        <p className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">Schedule message</p>
                                        {SCHEDULE_OPTIONS.filter((o) => o.offsetMs !== 0).map((opt) => (
                                            <button key={opt.label} type="button" onClick={() => { if (opt.label === "Custom time") { setShowCustomTime(true); setShowScheduleMenu(false); } else { setScheduleOption(opt); setShowScheduleMenu(false); } }} className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition ${scheduleOption.label === opt.label ? "text-[#007a5a] font-semibold" : "text-gray-700"}`}>{opt.label}</button>
                                        ))}
                                        <div className="border-t border-gray-100" />
                                        <button type="button" onClick={() => { setScheduleOption(SCHEDULE_OPTIONS[0]); setShowScheduleMenu(false); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition">Send now</button>
                                    </div>
                                )}
                            </div>
                        </div>
                        {isScheduled && <p className="text-xs text-gray-500 text-right flex items-center justify-end gap-1"><Clock className="w-3 h-3" />Scheduled: {scheduleOption.label}{scheduleOption.label === "Custom time" && customDate && customTime && <span className="ml-1">({customDate} {customTime})</span>}</p>}
                    </div>
                </div>
            </div>
            {showCustomTime && <CustomTimePicker customDate={customDate} customTime={customTime} onDateChange={setCustomDate} onTimeChange={setCustomTime} onConfirm={() => { setScheduleOption({ label: "Custom time", offsetMs: null }); setShowCustomTime(false); }} onCancel={() => setShowCustomTime(false)} />}
        </>
    );
}
