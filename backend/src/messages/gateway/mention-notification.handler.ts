import { Socket, Server } from 'socket.io';
import { MessagesFacadeService } from '../services/messages-facade.service';
import { Repository } from 'typeorm';
import { Channel } from '../../channels/entities/channel.entity';

export async function dispatchMentionNotifications(
    client: Socket,
    server: Server,
    created: any,
    payload: any,
    senderId: number,
    messagesService: MessagesFacadeService,
    channelRepo: Repository<Channel>,
) {
    try {
        const mentionResults = await messagesService.processMentions(created.id, payload.channel_id, payload.content ?? '');
        const [channelName, senderName, workspaceCreatorId, channelInfo] = await Promise.all([
            messagesService.getChannelName(payload.channel_id),
            messagesService.getSenderName(senderId),
            messagesService.getWorkspaceCreatorId(payload.channel_id),
            channelRepo.findOne({ where: { id: payload.channel_id }, select: { isDM: true } }),
        ]);
        const isDM = channelInfo?.isDM ?? false;
        for (const result of mentionResults) {
            for (const uid of result.userIds) {
                if (uid === senderId) continue;
                const notifyType = result.notifyType === 'everyone'
                    ? (uid === workspaceCreatorId ? 'everyone' : 'here')
                    : (result.notifyType ?? result.type);
                server.to(`user:${uid}`).emit('MENTION_NOTIFY', {
                    type: notifyType, mention_type: result.type, message_id: created.id,
                    channel_id: payload.channel_id, is_dm: isDM, sender_id: senderId,
                    sender_name: senderName, channel_name: channelName,
                });
            }
        }
    } catch (err: any) { console.error('processMentions error:', err?.message); }
}
