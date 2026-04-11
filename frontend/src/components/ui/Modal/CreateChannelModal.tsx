"use client";

import { useState, useEffect } from "react";
import { X, Lock, Hash } from "lucide-react";
import { api } from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import type { ChannelMember } from "@/providers/channelProvider";
import { StepName } from "./CreateChannel/StepName";
import { StepVisibility } from "./CreateChannel/StepVisibility";
import { StepInvite } from "./CreateChannel/StepInvite";

type Props = { modal: boolean; onClose: () => void; onChannelCreated?: () => void | Promise<void> };
type Step = 1 | 2 | 3;
type Visibility = "public" | "private";

const CreateChannelModal = ({ modal, onClose, onChannelCreated }: Props) => {
  const [step, setStep] = useState<Step>(1);
  const [name, setName] = useState("");
  const [visibility, setVisibility] = useState<Visibility>("public");
  const [workspaceName, setWorkspaceName] = useState<string | null>(null);
  const [createError, setCreateError] = useState<string | null>(null);
  const [allMembers, setAllMembers] = useState<ChannelMember[]>([]);
  const [selected, setSelected] = useState<ChannelMember[]>([]);
  const [membersError, setMembersError] = useState(false);
  const { user } = useAuth();
  const { channels } = useChannel();
  const maxLength = 80;

  const slug = name.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9_-]/g, "");
  const isDuplicate = slug.length > 0 && channels.some((c) => !c.isDM && c.name.toLowerCase() === slug);
  const canProceedStep1 = slug.length > 0 && !isDuplicate;

  useEffect(() => {
    if (!modal) return;
    const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
    if (!wsId) return;
    api.get(`/workspaces/${wsId}`).then((res: any) => setWorkspaceName(res?.workspace?.name ?? null)).catch(() => setWorkspaceName(null));
  }, [modal]);

  useEffect(() => {
    if (step !== 3) return;
    const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
    if (!wsId) return;
    setMembersError(false);
    api.get(`/workspaces/${wsId}/members`).then((res: any) => {
      const list: ChannelMember[] = Array.isArray(res?.members) ? res.members : [];
      setAllMembers(list.filter((m) => m.id !== user?.id));
    }).catch(() => setMembersError(true));
  }, [step, user?.id]);

  const reset = () => { setStep(1); setName(""); setVisibility("public"); setSelected([]); setAllMembers([]); setMembersError(false); setCreateError(null); onClose(); };

  const handleCreate = async (memberIds: number[] = []) => {
    if (!slug) return;
    setCreateError(null);
    const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
    if (!wsId) return;
    try {
      const res = (await api.post("/channel", { name: slug, isPrivate: visibility === "private", workspace_id: Number(wsId), members: memberIds })) as { ok?: boolean; error?: string };
      if (res?.ok === false) { setCreateError(res.error === "name_taken" ? "A channel with this name already exists." : "Failed to create channel."); if (res.error === "name_taken") setStep(1); return; }
      await onChannelCreated?.(); reset();
    } catch (e: any) {
      const status = e?.response?.status;
      if (status === 409) { setCreateError("A channel with this name already exists."); setStep(1); }
      else setCreateError(e?.response?.data?.message ?? "Failed to create channel.");
    }
  };

  const toggleMember = (m: ChannelMember) => setSelected((prev) => prev.some((s) => s.id === m.id) ? prev.filter((s) => s.id !== m.id) : [...prev, m]);
  const totalSteps = visibility === "private" ? 3 : 2;

  if (!modal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-[520px] bg-white rounded-xl shadow-2xl p-7 flex flex-col" style={{ minHeight: 300 }}>
        <div className="flex justify-between items-start mb-3">
          <div>
            <h2 className="text-[23px] font-semibold text-gray-800">
              {step === 3 ? <span className="flex items-center gap-1">Add people to <Lock className="inline w-5 h-5 text-gray-700" /> {name}</span> : "Create a channel"}
            </h2>
            {step === 2 && <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">{visibility === "private" ? <Lock className="w-3.5 h-3.5" /> : <Hash className="w-3.5 h-3.5" />}{name}</p>}
            {step === 3 && <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5"><Lock className="w-3.5 h-3.5" /> {name}</p>}
          </div>
          <button onClick={reset}><X className="w-5 h-5 text-gray-500 hover:text-gray-700 transition cursor-pointer" /></button>
        </div>
        <div className="flex-1 relative overflow-hidden">
          {step === 1 && <StepName name={name} slug={slug} isDuplicate={isDuplicate} createError={createError} maxLength={maxLength} onChange={(v) => { setName(v); setCreateError(null); }} />}
          {step === 2 && <StepVisibility visibility={visibility} workspaceName={workspaceName} onChange={setVisibility} />}
          {step === 3 && <StepInvite allMembers={allMembers} membersError={membersError} selected={selected} onToggle={toggleMember} />}
        </div>
        <div className="flex justify-between items-center mt-4">
          <span className="text-sm text-gray-500">Step {step} of {totalSteps}</span>
          {step === 1 && <button disabled={!canProceedStep1} onClick={() => setStep(2)} className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${canProceedStep1 ? "bg-green-800 text-white hover:bg-green-900" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}>Next</button>}
          {step === 2 && <div className="flex gap-2"><button onClick={() => setStep(1)} className="px-5 py-2 border rounded-lg text-sm hover:bg-gray-100 transition cursor-pointer">Back</button><button onClick={() => visibility === "private" ? setStep(3) : handleCreate()} className="px-4 py-2 bg-green-800 text-white rounded-lg text-sm hover:bg-green-900 transition cursor-pointer">{visibility === "private" ? "Next" : "Create"}</button></div>}
          {step === 3 && <div className="flex gap-2"><button onClick={() => handleCreate([])} className="px-5 py-2 border rounded-lg text-sm hover:bg-gray-100 transition cursor-pointer">Skip</button><button onClick={() => handleCreate(selected.map((m) => m.id))} className="px-4 py-2 bg-green-800 text-white rounded-lg text-sm hover:bg-green-900 transition cursor-pointer">Add</button></div>}
        </div>
      </div>
    </div>
  );
};

export default CreateChannelModal;
