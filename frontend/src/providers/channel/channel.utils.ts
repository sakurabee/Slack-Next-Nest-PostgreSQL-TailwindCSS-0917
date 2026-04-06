import { ApiChannel, Channel, ChannelMember } from "./channel.types";

export function dmTitle(c: ApiChannel, selfId: number | null): string {
    if (!c.isDM || !c.members?.length) return c.name;
    const other = c.members.find((m) => m.id !== selfId);
    return other?.display_name || other?.name || c.name;
}

export function normalizeChannels(list: ApiChannel[], selfId: number | null): Channel[] {
    return list.map((c) => ({
        id: c.id, name: c.name, isDM: !!c.isDM, is_private: c.is_private,
        is_member: c.is_member ?? true, workspace_id: c.workspace_id, members: c.members,
        displayName: c.isDM ? dmTitle(c, selfId) : c.name,
        creator_id: c.creator_id, creator_name: c.creator_name ?? null, created_at: c.created_at ?? null,
    }));
}
