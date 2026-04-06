import { Socket } from 'socket.io';
import { Server } from 'socket.io';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkspaceMemberSuspension, RestrictionFlag, isActionBlocked } from '../../workspaces/entities/workspace-member-suspension.entity';
import { Channel } from '../../channels/entities/channel.entity';

export function getSenderId(client: Socket): number | null {
    const id = (client as any).senderId;
    return typeof id === 'number' && !isNaN(id) ? id : null;
}

export function getChannelRoom(channelId: number) { return `channel:${channelId}`; }
export function getUserRoom(userId: number) { return `user:${userId}`; }

export function broadcastToChannel(server: Server, channelId: number, event: string, payload: unknown) {
    server.to(getChannelRoom(channelId)).emit(event, payload);
}

export async function checkActionBlocked(
    suspensionsRepo: Repository<WorkspaceMemberSuspension>,
    channelRepo: Repository<Channel>,
    userId: number,
    channelId: number,
    flag: RestrictionFlag,
): Promise<boolean> {
    const channel = await channelRepo.findOne({ where: { id: channelId }, select: { workspace_id: true, isDM: true } });
    if (!channel) return false;
    const suspension = await suspensionsRepo.findOne({ where: { workspace_id: channel.workspace_id, user_id: userId } });
    if (!suspension) return false;
    if (suspension.expires_at !== null && suspension.expires_at <= new Date()) {
        await suspensionsRepo.remove(suspension);
        return false;
    }
    if (channel.isDM) return isActionBlocked(suspension.flags, RestrictionFlag.DM);
    return isActionBlocked(suspension.flags, flag);
}
