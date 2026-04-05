"use client";

// DKH

import { useState, useEffect, useRef } from "react";
import { X, Lock, Hash } from "lucide-react";
import { api } from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import type { ChannelMember } from "@/providers/channelProvider";

type Props = {
  modal: boolean;
  onClose: () => void;
  onChannelCreated?: () => void | Promise<void>;
};

type Step = 1 | 2 | 3;
type Visibility = "public" | "private";

const CreateChannelModal = ({ modal, onClose, onChannelCreated }: Props) => {
  const [step, setStep] = useState<Step>(1);
  const [name, setName] = useState("");
  const [visibility, setVisibility] = useState<Visibility>("public");
  const [workspaceName, setWorkspaceName] = useState<string | null>(null);
  const [createError, setCreateError] = useState<string | null>(null);

  const [query, setQuery] = useState("");
  const [allMembers, setAllMembers] = useState<ChannelMember[]>([]);
  const [selected, setSelected] = useState<ChannelMember[]>([]);
  const [membersError, setMembersError] = useState(false);

  const { user } = useAuth();
  const { channels } = useChannel();
  const maxLength = 80;
  const inputRef = useRef<HTMLInputElement>(null);

  // Derive slug the same way the backend does
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9_-]/g, "");

  // Real-time duplicate check against existing non-DM channels
  const isDuplicate =
    slug.length > 0 &&
    channels.some((c) => !c.isDM && c.name.toLowerCase() === slug);

  const canProceedStep1 = slug.length > 0 && !isDuplicate;

  useEffect(() => {
    if (!modal) return;
    const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
    if (!wsId) return;
    api
      .get(`/workspaces/${wsId}`)
      .then((res: any) => setWorkspaceName(res?.workspace?.name ?? res?.name ?? null))
      .catch(() => setWorkspaceName(null));
  }, [modal]);

  useEffect(() => {
    if (step !== 3) return;
    const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
    if (!wsId) return;
    setMembersError(false);
    api
      .get(`/workspaces/${wsId}/members`)
      .then((res: any) => {
        const list: ChannelMember[] = Array.isArray(res?.members) ? res.members : [];
        setAllMembers(list.filter((m) => m.id !== user?.id));
      })
      .catch(() => setMembersError(true));
  }, [step, user?.id]);

  const reset = () => {
    setStep(1);
    setName("");
    setVisibility("public");
    setQuery("");
    setSelected([]);
    setAllMembers([]);
    setMembersError(false);
    setCreateError(null);
    onClose();
  };

  const handleCreate = async (memberIds: number[] = []) => {
    if (!slug) return;
    setCreateError(null);
    const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
    if (!wsId) return;

    try {
      const res = (await api.post("/channel", {
        name: slug,
        isPrivate: visibility === "private",
        workspace_id: Number(wsId),
        members: memberIds,
      })) as { ok?: boolean; error?: string };

      if (res?.ok === false) {
        if (res.error === "name_taken") {
          setCreateError("A channel with this name already exists. Please choose a different name.");
          setStep(1);
        } else {
          setCreateError("Failed to create channel. Please try again.");
        }
        return;
      }
      await onChannelCreated?.();
      reset();
    } catch (e: any) {
      const status = e?.response?.status;
      const msg = e?.response?.data?.message;
      if (status === 409) {
        setCreateError("A channel with this name already exists. Please choose a different name.");
        setStep(1);
      } else {
        setCreateError(msg ?? "Failed to create channel. Please try again.");
      }
    }
  };

  const handleNextFromStep2 = () => {
    if (visibility === "private") setStep(3);
    else handleCreate();
  };

  const toggleMember = (m: ChannelMember) => {
    setSelected((prev) =>
      prev.some((s) => s.id === m.id) ? prev.filter((s) => s.id !== m.id) : [...prev, m]
    );
  };

  const filtered = allMembers.filter((m) => {
    const q = query.toLowerCase();
    return (
      m.name?.toLowerCase().includes(q) ||
      m.display_name?.toLowerCase().includes(q) ||
      m.email?.toLowerCase().includes(q)
    );
  });

  const totalSteps = visibility === "private" ? 3 : 2;

  return (
    <>
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-[520px] bg-white rounded-xl shadow-2xl p-7 flex flex-col" style={{ minHeight: 300 }}>
            {/* HEADER */}
            <div className="flex justify-between items-start mb-3">
              <div>
                <h2 className="text-[23px] font-semibold text-gray-800">
                  {step === 3 ? (
                    <span className="flex items-center gap-1">
                      Add people to <Lock className="inline w-5 h-5 text-gray-700" /> {name}
                    </span>
                  ) : (
                    "Create a channel"
                  )}
                </h2>
                {step === 2 && (
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                    {visibility === "private" ? <Lock className="w-3.5 h-3.5" /> : <Hash className="w-3.5 h-3.5" />}
                    {name}
                  </p>
                )}
                {step === 3 && (
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                    <Lock className="w-3.5 h-3.5" /> {name}
                  </p>
                )}
              </div>
              <button onClick={reset}>
                <X className="w-5 h-5 text-gray-500 hover:text-gray-700 transition" />
              </button>
            </div>

            {/* CONTENT */}
            <div className="flex-1 relative overflow-hidden">
              {/* STEP 1 — Name */}
              {step === 1 && (
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Name</label>
                  <div className="relative mb-2">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">#</span>
                    <input
                      autoFocus
                      ref={inputRef}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value.slice(0, maxLength));
                        setCreateError(null);
                      }}
                      placeholder="e.g. plan-budget"
                      className={`w-full pl-8 pr-14 py-2.5 border rounded-lg outline-none transition focus:ring-2 ${isDuplicate
                          ? "border-red-400 focus:ring-red-300/50"
                          : "focus:ring-blue-500/50"
                        }`}
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
                      {maxLength - name.length}
                    </span>
                  </div>

                  {isDuplicate && (
                    <p className="text-xs text-red-500 mb-1 flex items-center gap-1">
                      ⚠ A channel named <strong className="mx-0.5">#{slug}</strong> already exists. Please choose a different name.
                    </p>
                  )}

                  {createError && !isDuplicate && (
                    <p className="text-xs text-red-500 mb-1">{createError}</p>
                  )}

                  <p className="text-xs text-gray-500">Channels are where conversations happen around a topic.</p>
                </div>
              )}

              {/* STEP 2 — Visibility */}
              {step === 2 && (
                <div>
                  <p className="text-sm font-semibold mb-3">Visibility</p>
                  {(["public", "private"] as Visibility[]).map((v) => (
                    <label key={v} className="flex gap-3 mb-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition">
                      <input type="radio" checked={visibility === v} onChange={() => setVisibility(v)} />
                      <span className="text-sm">
                        <b className="capitalize">{v}</b> –{" "}
                        {v === "public"
                          ? `anyone in ${workspaceName ?? "this workspace"}`
                          : "only specific people"}
                      </span>
                    </label>
                  ))}
                </div>
              )}

              {/* STEP 3 — Invite people */}
              {step === 3 && (
                <div>
                  {membersError && (
                    <p className="text-sm text-red-500 mb-2">
                      Failed to load members.{" "}
                      <button className="underline" onClick={() => setMembersError(false)}>Retry</button>
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1 mb-2 min-h-[28px]">
                    {selected.map((m) => (
                      <span key={m.id} className="flex items-center gap-1 bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">
                        {m.display_name || m.name}
                        <button onClick={() => toggleMember(m)}><X className="w-3 h-3" /></button>
                      </span>
                    ))}
                  </div>
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by name or email"
                    className="w-full px-3 py-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/50 mb-2"
                  />
                  <div className="max-h-[160px] overflow-y-auto border rounded-lg divide-y">
                    {filtered.length === 0 && (
                      <p className="text-xs text-gray-400 p-3">No results. Try finding your team member by their name.</p>
                    )}
                    {filtered.map((m) => {
                      const isSelected = selected.some((s) => s.id === m.id);
                      return (
                        <div
                          key={m.id}
                          className={`flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-gray-50 text-sm ${isSelected ? "bg-blue-50" : ""}`}
                          onClick={() => toggleMember(m)}
                        >
                          <span className="flex-1 truncate">{m.display_name || m.name}</span>
                          <span className="text-gray-400 text-xs truncate">{m.email}</span>
                          {isSelected && <span className="text-blue-600 text-xs font-medium">✓</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* FOOTER */}
            <div className="flex justify-between items-center mt-4">
              <span className="text-sm text-gray-500">Step {step} of {totalSteps}</span>

              {step === 1 && (
                <button
                  disabled={!canProceedStep1}
                  onClick={() => setStep(2)}
                  className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${canProceedStep1
                      ? "bg-green-800 text-white hover:bg-green-900"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                >
                  Next
                </button>
              )}

              {step === 2 && (
                <div className="flex gap-2">
                  <button onClick={() => setStep(1)} className="px-5 py-2 border rounded-lg text-sm hover:bg-gray-100 transition">
                    Back
                  </button>
                  <button onClick={handleNextFromStep2} className="px-4 py-2 bg-green-800 text-white rounded-lg text-sm hover:bg-green-900 transition">
                    {visibility === "private" ? "Next" : "Create"}
                  </button>
                </div>
              )}

              {step === 3 && (
                <div className="flex gap-2">
                  <button onClick={() => handleCreate([])} className="px-5 py-2 border rounded-lg text-sm hover:bg-gray-100 transition">
                    Skip
                  </button>
                  <button onClick={() => handleCreate(selected.map((m) => m.id))} className="px-4 py-2 bg-green-800 text-white rounded-lg text-sm hover:bg-green-900 transition">
                    Add
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateChannelModal;
