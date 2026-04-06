"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { X } from "lucide-react";
import { useChannel } from "@/hooks/useChannel";
import type { Channel, ChannelMember } from "@/providers/channelProvider";
import { useSocket } from "@/providers/socketProvider";
import { api } from "@/services/api";
import ForwardNoteEditor, { type ForwardNoteEditorHandle } from "./ForwardNoteEditor";
import { CustomTimePicker } from "./ForwardMessage/CustomTimePicker";
import { SCHEDULE_OPTIONS, ScheduleOption, computeSendAt } from "./ForwardMessage/forwardUtils";
import { ForwardTargetPicker } from "./ForwardMessage/ForwardTargetPicker";
import { ForwardSendControls } from "./ForwardMessage/ForwardSendControls";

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
            const channelId = selected.kind === "channel" ? selected.channel.id : await getOrCreateDmChannel(selected.peer.id);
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

    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
                <div className="w-[540px] bg-white rounded-xl shadow-2xl flex flex-col overflow-visible">
                    <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
                        <h2 className="text-lg font-bold text-gray-900">Forward this message</h2>
                        <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-700 transition"><X className="w-5 h-5" /></button>
                    </div>
                    <div className="px-5 py-4 flex flex-col gap-3">
                        <ForwardTargetPicker search={search} selected={selected} filtered={filtered} showDropdown={showDropdown} hasError={!!(error && !selected)} searchRef={searchRef}
                            onSearchChange={(v) => { setSearch(v); setShowDropdown(true); }} onFocus={() => setShowDropdown(true)}
                            onSelect={(t) => { setSelected(t); setSearch(""); setShowDropdown(false); }}
                            onClear={() => { setSelected(null); setSearch(""); }} />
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
                        <ForwardSendControls selected={!!selected} sending={sending} scheduleOption={scheduleOption} customDate={customDate} customTime={customTime} showScheduleMenu={showScheduleMenu}
                            onSend={handleSend} onToggleScheduleMenu={() => setShowScheduleMenu((v) => !v)}
                            onSelectSchedule={(opt) => { setScheduleOption(opt); setShowScheduleMenu(false); }}
                            onShowCustomTime={() => { setShowCustomTime(true); setShowScheduleMenu(false); }}
                            onCopyLink={() => navigator.clipboard?.writeText(messageContent)} />
                    </div>
                </div>
            </div>
            {showCustomTime && <CustomTimePicker customDate={customDate} customTime={customTime} onDateChange={setCustomDate} onTimeChange={setCustomTime} onConfirm={() => { setScheduleOption({ label: "Custom time", offsetMs: null }); setShowCustomTime(false); }} onCancel={() => setShowCustomTime(false)} />}
        </>
    );
}
