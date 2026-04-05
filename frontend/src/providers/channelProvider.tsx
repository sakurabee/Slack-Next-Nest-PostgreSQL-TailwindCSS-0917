"use client";

import { api } from "@/services/api";
import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export type ChannelMember = {
  id: number;
  name: string;
  email: string;
  display_name?: string | null;
  avatar?: string | null;
  status?: string;
};

export type Channel = {
  id: number;
  name: string;
  isDM: boolean;
  is_private?: boolean;
  is_member?: boolean;
  workspace_id?: number;
  members?: ChannelMember[];
  displayName: string;
  creator_id?: number;
  creator_name?: string | null;
  created_at?: string | null;
};

type ApiChannel = {
  id: number;
  name: string;
  is_private?: boolean;
  is_member?: boolean;
  isDM: boolean;
  workspace_id?: number;
  members?: ChannelMember[];
  creator_id?: number;
  creator_name?: string | null;
  created_at?: string | null;
};

function dmTitle(c: ApiChannel, selfId: number | null): string {
  if (!c.isDM || !c.members?.length) return c.name;
  const other = c.members.find((m) => m.id !== selfId);
  return other?.display_name || other?.name || c.name;
}

function normalizeChannels(list: ApiChannel[], selfId: number | null): Channel[] {
  return list.map((c) => ({
    id: c.id,
    name: c.name,
    isDM: !!c.isDM,
    is_private: c.is_private,
    is_member: c.is_member ?? true,
    workspace_id: c.workspace_id,
    members: c.members,
    displayName: c.isDM ? dmTitle(c, selfId) : c.name,
    creator_id: c.creator_id,
    creator_name: c.creator_name ?? null,
    created_at: c.created_at ?? null,
  }));
}

type ChannelContextType = {
  channels: Channel[];
  currentChannel: number | null;
  currentChannelTitle: string | null;
  currentWorkspaceId: number | null;
  workspaceCreatorId: number | null;
  setCurrentChannel: (channel: number) => void;
  setCurrentWorkspaceId: (id: number) => void;
  refreshChannels: () => Promise<void>;
  /** Other users you can message in this workspace (excludes current user). */
  peers: ChannelMember[];
  refreshPeers: () => Promise<void>;
};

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
    // Persist so it survives page refresh
    if (typeof window !== "undefined") {
      localStorage.setItem("currentWorkspaceId", String(id));
    }
  }, []);

  // Restore workspace from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("currentWorkspaceId");
      if (saved && Number(saved) > 0) {
        setCurrentWorkspaceIdState(Number(saved));
      }
    }
  }, []);

  const fetchChannels = useCallback(async () => {
    if (selfId == null || currentWorkspaceId == null) return;
    try {
      const res = (await api.get(`/channel?workspace_id=${currentWorkspaceId}`)) as {
        ok?: boolean;
        channels?: ApiChannel[];
        error?: string;
      };

      if (res?.ok === false) {
        console.error("Channels error:", res.error);
        setChannels([]);
        return;
      }

      const rawList = Array.isArray(res?.channels) ? res.channels : [];
      const nextChannels = normalizeChannels(rawList, selfId);
      setChannels(nextChannels);
      // Only auto-select first channel if there's no current channel or it's not in the new list
      setCurrentChannel((cur) => {
        if (nextChannels.length === 0) return cur;
        if (cur != null && nextChannels.some((c) => c.id === cur)) return cur;
        return nextChannels[0].id;
      });
    } catch (err) {
      console.error("Failed to fetch channels:", err);
      setChannels([]);
    }
  }, [selfId, currentWorkspaceId]);

  const fetchPeers = useCallback(async () => {
    if (selfId == null || currentWorkspaceId == null) return;
    try {
      const res = (await api.get(`/workspaces/${currentWorkspaceId}/members`)) as {
        ok?: boolean;
        members?: ChannelMember[];
        error?: string;
      };

      if (res?.ok === false) {
        console.error("Members error:", res.error);
        setPeers([]);
        return;
      }
      setPeers(Array.isArray(res?.members) ? res.members.filter((m) => m.id !== selfId) : []);
    } catch (err) {
      console.error("Failed to fetch members:", err);
      setPeers([]);
    }
  }, [selfId, currentWorkspaceId]);

  const fetchWorkspaceCreator = useCallback(async () => {
    if (currentWorkspaceId == null) return;
    try {
      const res = (await api.get(`/workspaces/${currentWorkspaceId}`)) as { ok?: boolean; workspace?: { creator_id?: number } };
      if (res?.ok && res.workspace?.creator_id) {
        setWorkspaceCreatorId(res.workspace.creator_id);
      }
    } catch { /* ignore */ }
  }, [currentWorkspaceId]);

  useEffect(() => {
    if (authLoading) return;
    if (selfId == null || currentWorkspaceId == null) {
      setChannels([]);
      setPeers([]);
      setCurrentChannel(null);
      return;
    }
    void fetchChannels();
    void fetchPeers();
    void fetchWorkspaceCreator();
  }, [authLoading, selfId, currentWorkspaceId, fetchChannels, fetchPeers]);

  return (
    <ChannelContext.Provider
      value={{
        channels,
        currentChannel,
        currentChannelTitle,
        currentWorkspaceId,
        workspaceCreatorId,
        setCurrentChannel,
        setCurrentWorkspaceId,
        refreshChannels: fetchChannels,
        peers,
        refreshPeers: fetchPeers,
      }}
    >
      {children}
    </ChannelContext.Provider>
  );
};
