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
  members?: ChannelMember[];
  displayName: string;
};

type ApiChannel = {
  id: number;
  name: string;
  is_private?: boolean;
  isDM: boolean;
  members?: ChannelMember[];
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
    members: c.members,
    displayName: c.isDM ? dmTitle(c, selfId) : c.name,
  }));
}

type ChannelContextType = {
  channels: Channel[];
  currentChannel: number | null;
  currentChannelTitle: string | null;
  setCurrentChannel: (channel: number) => void;
  refreshChannels: () => Promise<void>;
  /** Other users you can message (excludes current user). */
  peers: ChannelMember[];
  refreshPeers: () => Promise<void>;
};

export const ChannelContext = createContext<ChannelContextType | undefined>(undefined);

export const ChannelProvider = ({ children }: { children: React.ReactNode }) => {
  const { user, loading: authLoading } = useAuth();
  const [channels, setChannels] = useState<Channel[]>([]);
  const [peers, setPeers] = useState<ChannelMember[]>([]);
  const [currentChannel, setCurrentChannel] = useState<number | null>(null);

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

  const fetchChannels = useCallback(async () => {
    if (selfId == null) return;
    try {
      const res = (await api.get("/channel")) as {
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
      setCurrentChannel((cur) => {
        if (nextChannels.length === 0) return cur;
        if (cur == null) return nextChannels[0].id;
        return nextChannels.some((c) => c.id === cur) ? cur : nextChannels[0].id;
      });
    } catch (err) {
      console.error("Failed to fetch channels:", err);
      setChannels([]);
    }
  }, [selfId]);

  const fetchPeers = useCallback(async () => {
    if (selfId == null) return;
    try {
      const res = (await api.get("/users/peers")) as {
        ok?: boolean;
        members?: ChannelMember[];
        error?: string;
      };

      if (res?.ok === false) {
        console.error("Members error:", res.error);
        setPeers([]);
        return;
      }
      setPeers(Array.isArray(res?.members) ? res.members : []);
    } catch (err) {
      console.error("Failed to fetch members:", err);
      setPeers([]);
    }
  }, [selfId]);

  useEffect(() => {
    if (authLoading) return;
    if (selfId == null) {
      setChannels([]);
      setPeers([]);
      setCurrentChannel(null);
      return;
    }
    void fetchChannels();
    void fetchPeers();
  }, [authLoading, selfId, fetchChannels, fetchPeers]);

  return (
    <ChannelContext.Provider
      value={{
        channels,
        currentChannel,
        currentChannelTitle,
        setCurrentChannel,
        refreshChannels: fetchChannels,
        peers,
        refreshPeers: fetchPeers,
      }}
    >
      {children}
    </ChannelContext.Provider>
  );
};
