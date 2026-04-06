"use client";

import MessageInput from "@/components/ui/Message/MessageInput";
import { useChannel } from "@/hooks/useChannel";
import { useAuth } from "@/hooks/useAuth";

export function MessageInputConnected() {
    const { channels, currentChannel } = useChannel();
    const { user } = useAuth();
    const selfId = user?.id != null ? Number(user.id) : null;
    const ch = channels.find((c) => c.id === currentChannel);
    let placeholder = "Message #channel";
    if (ch?.isDM) {
        const peer = (ch.members ?? []).find((m) => m.id !== selfId);
        const peerName = peer?.display_name || peer?.name || "them";
        placeholder = `Message ${peerName}`;
    } else if (ch) {
        placeholder = `Message #${ch.displayName}`;
    }
    return <MessageInput placeholder={placeholder} />;
}
