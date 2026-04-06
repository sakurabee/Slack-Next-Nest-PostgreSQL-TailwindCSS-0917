import { Socket, Server } from 'socket.io';
import { MessagesFacadeService, buildForwardContent } from '../services/messages-facade.service';
import { RestrictionFlag } from '../../workspaces/entities/workspace-member-suspension.entity';
import { getSenderId, getChannelRoom, broadcastToChannel, checkActionBlocked } from './gateway-helpers';
import { Repository } from 'typeorm';
import { WorkspaceMemberSuspension } from '../../workspaces/entities/workspace-member-suspension.entity';
import { Channel } from '../../channels/entities/channel.entity';

export async function handleForwardMessage(
    client: Socket,
    server: Server,
    payload: any,
    messagesService: MessagesFacadeService,
    suspensionsRepo: Repository<WorkspaceMemberSuspension>,
    channelRepo: Repository<Channel>,
) {
    const senderId = getSenderId(client);
    if (!senderId) { client.emit('ERROR', { event: 'FORWARD_MESSAGE', message: 'Unauthorized' }); return; }
    const channelId = Number(payload.channel_id);
    if (!channelId) { client.emit('ERROR', { event: 'FORWARD_MESSAGE', message: 'channel_id required' }); return; }
    if (await checkActionBlocked(suspensionsRepo, channelRepo, senderId, channelId, RestrictionFlag.CHANNEL_CHAT)) {
        client.emit('ERROR', { event: 'FORWARD_MESSAGE', message: 'You are restricted from sending messages.' });
        return;
    }
    const content: string = payload.content ?? '';
    const forwardedContent: string | null = payload.forwarded_content ?? null;
    const forwardedFrom: string | null = payload.forwarded_from ?? null;
    const sendAt: Date | null = payload.send_at ? new Date(payload.send_at) : null;
    try {
        if (sendAt && sendAt > new Date()) {
            await messagesService.scheduleForward({ sender_id: senderId, channel_id: channelId, content, forwarded_content: forwardedContent, forwarded_from: forwardedFrom, send_at: sendAt });
            client.emit('FORWARD_SCHEDULED', { ok: true, send_at: sendAt });
        } else {
            const combined = buildForwardContent(forwardedContent, forwardedFrom, content);
            const created = await messagesService.createMessage({ sender_id: senderId, channel_id: channelId, parent_id: null, content: combined });
            client.emit('FORWARD_SENT', { ok: true, message_id: created.id });
            client.join(getChannelRoom(channelId));
            const messages = await messagesService.getChannelMessages(channelId);
            broadcastToChannel(server, channelId, 'MESSAGE_SEND', messages);
            const fullMessage = messages.find((m: any) => m.id === created.id) ?? created;
            broadcastToChannel(server, channelId, 'SEND_MESSAGE', fullMessage);
        }
    } catch (err: any) {
        client.emit('ERROR', { event: 'FORWARD_MESSAGE', message: err?.message ?? 'Failed to forward' });
    }
}
