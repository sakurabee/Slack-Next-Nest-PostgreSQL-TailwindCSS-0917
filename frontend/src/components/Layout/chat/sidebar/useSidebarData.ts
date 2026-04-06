"use client";

import { useMemo } from "react";
import { useChannel } from "@/hooks/useChannel";
import { useMessage } from "@/hooks/useMessage";

export function useSidebarData() {
    const { channels: allChannels, peers, currentWorkspaceId, currentChannel } = useChannel();
    const { unreadByChannel } = useMessage();
    const channels = allChannels.filter((item) => !item.isDM);
    const dms = allChannels.filter((item) => item.isDM);

    const peerChannelMap = useMemo(() => {
        const map: Record<number, number> = {};
        for (const dm of dms) {
            const peer = (dm.members ?? []).find((m) => peers.some((p) => p.id === m.id));
            if (peer) map[peer.id] = dm.id;
        }
        return map;
    }, [dms, peers]);

    const sortedChannels = useMemo(() => {
        return [...channels].sort((a, b) => {
            const ua = unreadByChannel[a.id] ?? 0;
            const ub = unreadByChannel[b.id] ?? 0;
            if (ua > 0 && ub === 0) return -1;
            if (ub > 0 && ua === 0) return 1;
            return a.displayName.localeCompare(b.displayName);
        });
    }, [channels, unreadByChannel]);

    const sortedPeers = useMemo(() => {
        return [...peers].sort((a, b) => {
            const dmA = peerChannelMap[a.id];
            const dmB = peerChannelMap[b.id];
            const ua = dmA != null ? (unreadByChannel[dmA] ?? 0) : 0;
            const ub = dmB != null ? (unreadByChannel[dmB] ?? 0) : 0;
            if (ua > 0 && ub === 0) return -1;
            if (ub > 0 && ua === 0) return 1;
            return (a.display_name || a.name || "").localeCompare(b.display_name || b.name || "");
        });
    }, [peers, peerChannelMap, unreadByChannel]);

    return { sortedChannels, sortedPeers, peerChannelMap, currentWorkspaceId, currentChannel };
}
