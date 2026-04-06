"use client";

import { api } from "@/services/api";
import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Channel, ChannelMember, ChannelContextType, ApiChannel } from "./channel/channel.types";
import { normalizeChannels } from "./channel/channel.utils";

export type { ChannelMember, Channel };
export const ChannelContext = createContext<ChannelContextType | undefined>(undefined);

export const ChannelProvider = ({ children }: { children: React.ReactNode }) => {
  const { user, loading: authLoading } = useAuth();
  const [channels, setChannels] = useState<Channel[]>([]);
  const [peers, setPeers] = useState<ChannelMember[]>([]);
  const [currentChannel, setCurrentChannel] = useState<number | null>(null);
  const [currentWorkspaceId, setCurrentWorkspaceIdState] = useState<number | null>(null);
  const [workspaceCreatorId, setWorkspaceCreatorId] = useState<number | null>(null);

  const selfId = useMemo(() => {
    const raw = user?.id;
    if (raw === undefined || raw === null) return null;
    const n = Number(raw);
    return Number.isNaN(n) ? null : n;
  }, [user?.id]);

  const currentChannelTitle = useMemo(() => {
    if (currentChannel == null) return null;
    return channels.find((c) => c.id === currentChannel)?.displayName ?? null;
  }, [channels, currentChannel]);

  const setCurrentWorkspaceId = useCallback((id: number) => {
    setCurrentWorkspaceIdState(id);
    if (typeof window !== "undefined") localStorage.setItem("currentWorkspaceId", String(id));
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("currentWorkspaceId");
      if (saved && Number(saved) > 0) setCurrentWorkspaceIdState(Number(saved));
    }
  }, []);

  const fetchChannels = useCallback(async () => {
    if (selfId == null || currentWorkspaceId == null) return;
    try {
      const res = (await api.get(`/channel?workspace_id=${currentWorkspaceId}`)) as { ok?: boolean; channels?: ApiChannel[]; error?: string };
      if (res?.ok === false) { setChannels([]); return; }
      const nextChannels = normalizeChannels(Array.isArray(res?.channels) ? res.channels : [], selfId);
      setChannels(nextChannels);
      setCurrentChannel((cur) => {
        if (nextChannels.length === 0) return cur;
        if (cur != null && nextChannels.some((c) => c.id === cur)) return cur;
        return nextChannels[0].id;
      });
    } catch { setChannels([]); }
  }, [selfId, currentWorkspaceId]);

  const fetchPeers = useCallback(async () => {
    if (selfId == null || currentWorkspaceId == null) return;
    try {
      const res = (await api.get(`/workspaces/${currentWorkspaceId}/members`)) as { ok?: boolean; members?: ChannelMember[] };
      setPeers(Array.isArray(res?.members) ? res.members.filter((m) => m.id !== selfId) : []);
    } catch { setPeers([]); }
  }, [selfId, currentWorkspaceId]);

  const fetchWorkspaceCreator = useCallback(async () => {
    if (currentWorkspaceId == null) return;
    try {
      const res = (await api.get(`/workspaces/${currentWorkspaceId}`)) as { ok?: boolean; workspace?: { creator_id?: number } };
      if (res?.ok && res.workspace?.creator_id) setWorkspaceCreatorId(res.workspace.creator_id);
    } catch { /* ignore */ }
  }, [currentWorkspaceId]);

  useEffect(() => {
    if (authLoading) return;
    if (selfId == null || currentWorkspaceId == null) { setChannels([]); setPeers([]); setCurrentChannel(null); return; }
    void fetchChannels();
    void fetchPeers();
    void fetchWorkspaceCreator();
  }, [authLoading, selfId, currentWorkspaceId, fetchChannels, fetchPeers]);

  return (
    <ChannelContext.Provider value={{ channels, currentChannel, currentChannelTitle, currentWorkspaceId, workspaceCreatorId, setCurrentChannel, setCurrentWorkspaceId, refreshChannels: fetchChannels, peers, refreshPeers: fetchPeers }}>
      {children}
    </ChannelContext.Provider>
  );
};
