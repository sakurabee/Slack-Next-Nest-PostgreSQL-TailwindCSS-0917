"use client";

import React, { useState, useEffect, useCallback } from "react";
import { api } from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import { useSocket } from "@/providers/socketProvider";
import { AboutTab } from "./ChannelInfo/AboutTab";
import { MembersTab } from "./ChannelInfo/MembersTab";
import { SettingsTab } from "./ChannelInfo/SettingsTab";

type Tab = "About" | "Members" | "Tabs" | "Integrations" | "Settings";
type Member = { id: number; name: string; display_name?: string | null; avatar?: string | null; status?: string; email?: string };

interface Props {
    onClose: () => void; channelName?: string; channelId?: string;
    channelNumericId?: number; creatorId?: number; creatorName?: string; createdAt?: string;
}

const ChannelInfo: React.FC<Props> = ({ onClose, channelName = "#general", channelId = "C0ALXM15XL7", channelNumericId, creatorId, creatorName, createdAt }) => {
    const [activeTab, setActiveTab] = useState<Tab>("About");
    const { user } = useAuth();
    const { refreshChannels, peers, workspaceCreatorId } = useChannel();
    const { socket } = useSocket();
    const selfId = user?.id != null ? Number(user.id) : null;
    const isManager = (selfId != null && creatorId != null && selfId === creatorId) || (selfId != null && workspaceCreatorId != null && selfId === workspaceCreatorId);
    const resolvedCreatorName = creatorName ?? "Unknown";
    const resolvedCreatedDate = createdAt
        ? new Date(createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
        : "Unknown date";

    const [members, setMembers] = useState<Member[]>([]);
    const [membersLoading, setMembersLoading] = useState(false);
    const [memberSearch, setMemberSearch] = useState("");
    const [showAddPeople, setShowAddPeople] = useState(false);
    const [addQuery, setAddQuery] = useState("");
    const [addLoading, setAddLoading] = useState(false);
    const [removeLoadingId, setRemoveLoadingId] = useState<number | null>(null);
    const [newName, setNewName] = useState("");
    const [renameLoading, setRenameLoading] = useState(false);
    const [renameError, setRenameError] = useState("");
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [clearLoading, setClearLoading] = useState(false);
    const [settingsMsg, setSettingsMsg] = useState("");

    const fetchMembers = useCallback(async () => {
        if (!channelNumericId) return;
        setMembersLoading(true);
        try {
            const res = await api.get(`/channel/${channelNumericId}/members`) as any;
            if (res?.ok) setMembers(res.members ?? []);
        } finally { setMembersLoading(false); }
    }, [channelNumericId]);

    useEffect(() => { if (activeTab === "Members") fetchMembers(); }, [activeTab, fetchMembers]);

    const addablePeers = peers.filter((p) => p.id !== selfId && !members.some((m) => m.id === p.id) && (p.display_name ?? p.name).toLowerCase().includes(addQuery.toLowerCase()));

    const handleAddMember = async (userId: number) => {
        if (!channelNumericId) return;
        setAddLoading(true);
        try {
            const res = await api.post(`/channel/${channelNumericId}/members`, { user_id: userId }) as any;
            if (res?.ok) { setMembers(res.members ?? []); setShowAddPeople(false); setAddQuery(""); await refreshChannels(); }
        } finally { setAddLoading(false); }
    };

    const handleRemoveMember = async (userId: number) => {
        if (!channelNumericId) return;
        setRemoveLoadingId(userId);
        try {
            const res = await api.delete(`/channel/${channelNumericId}/members/${userId}`) as any;
            if (res?.ok) { setMembers(res.members ?? []); await refreshChannels(); }
        } finally { setRemoveLoadingId(null); }
    };

    const handleRename = async () => {
        if (!channelNumericId || !newName.trim()) return;
        setRenameLoading(true); setRenameError(""); setSettingsMsg("");
        try {
            const res = await api.post(`/channel/${channelNumericId}/rename`, { name: newName }) as any;
            if (res?.ok) { setSettingsMsg(`Channel renamed to #${res.channel.name}`); setNewName(""); await refreshChannels(); }
            else setRenameError(res?.error ?? "Failed to rename");
        } catch (e: any) {
            const msg = e?.response?.data?.message ?? e?.response?.data?.error ?? e?.message ?? "Failed to rename";
            setRenameError(Array.isArray(msg) ? msg.join(", ") : msg);
        } finally { setRenameLoading(false); }
    };

    const handleDeleteChannel = async () => {
        if (!channelNumericId) return;
        setDeleteLoading(true);
        try { await api.delete(`/channel/${channelNumericId}`); await refreshChannels(); onClose(); }
        finally { setDeleteLoading(false); }
    };

    const handleClearMessages = async () => {
        if (!channelNumericId) return;
        setClearLoading(true);
        try {
            const res = await api.delete(`/messages/channel/${channelNumericId}`) as any;
            if (res?.ok) { setSettingsMsg("All messages deleted."); socket?.emit("MESSAGE_GET", { channel_id: channelNumericId }); }
        } finally { setClearLoading(false); }
    };

    return (
        <div className="relative max-w-145 min-h-[87vh] bg-white shadow-lg font-sans rounded-lg">
            <h2 className="text-[22px] text-[#1D1C1D] font-bold pr-19 pt-5 pl-7">{channelName}</h2>
            <button onClick={onClose} className="absolute right-5 top-7 text-gray-600 w-6 h-6 text-[18px] font-bold rounded-md cursor-pointer hover:bg-gray-200 transition">✕</button>
            <div className="flex gap-2 pt-3 pb-2 pl-7">
                <div className="flex items-center gap-1 border border-gray-500 px-2 h-7 rounded-md cursor-pointer">
                    <img src="/images/channelInfo/star.svg" alt="" className="w-3.75 h-3.75" />
                    <img src="/images/channelInfo/downdirection.svg" alt="" className="w-3.75 h-3.75" />
                </div>
                <div className="flex items-center gap-1 border border-gray-500 px-2 h-7 rounded-md text-[13px] cursor-pointer font-bold text-gray-700">
                    <img src="/images/channelInfo/ring.svg" alt="" className="w-3.75 h-3.75" />All new posts
                    <img src="/images/channelInfo/downdirection.svg" alt="" className="w-3.75 h-3.75" />
                </div>
                <div className="flex items-center gap-1 border border-gray-500 px-3 h-7 rounded-md text-[13px] cursor-pointer font-bold text-gray-700">
                    <img src="/images/channelInfo/resiba.svg" alt="" className="w-3.75 h-3.75" />Huddle
                </div>
            </div>
            <div className="pl-5">
                {(["About", "Members", "Tabs", "Integrations", "Settings"] as Tab[]).map((tab) => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`py-1 mr-5 ml-2 cursor-pointer hover:border-b-2 hover:border-[#712f77b0] text-sm font-sans text-center ${activeTab === tab ? "border-b-2 border-[#712b77]" : "text-gray-700"}`}>
                        {tab}{tab === "Members" ? ` ${members.length || ""}` : ""}
                    </button>
                ))}
            </div>
            <div className="py-4 px-7 font-sans bg-gray-100">
                {activeTab === "About" && <AboutTab channelId={channelId ?? ""} resolvedCreatorName={resolvedCreatorName} resolvedCreatedDate={resolvedCreatedDate} />}
                {activeTab === "Members" && <MembersTab members={members} membersLoading={membersLoading} memberSearch={memberSearch} setMemberSearch={setMemberSearch} isManager={isManager} selfId={selfId} creatorId={creatorId} showAddPeople={showAddPeople} setShowAddPeople={setShowAddPeople} addQuery={addQuery} setAddQuery={setAddQuery} addablePeers={addablePeers} addLoading={addLoading} removeLoadingId={removeLoadingId} onAddMember={handleAddMember} onRemoveMember={handleRemoveMember} />}
                {activeTab === "Tabs" && <div className="text-gray-700 text-sm">Additional tabs content here.</div>}
                {activeTab === "Integrations" && <div className="text-gray-700 text-sm">Integrations content here.</div>}
                {activeTab === "Settings" && <SettingsTab isManager={isManager} settingsMsg={settingsMsg} newName={newName} setNewName={setNewName} renameLoading={renameLoading} renameError={renameError} deleteLoading={deleteLoading} clearLoading={clearLoading} onRename={handleRename} onDelete={handleDeleteChannel} onClear={handleClearMessages} />}
            </div>
        </div>
    );
};

export default ChannelInfo;
