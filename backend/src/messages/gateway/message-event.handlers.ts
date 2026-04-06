import { Socket, Server } from 'socket.io';
import { MessagesFacadeService } from '../services/messages-facade.service';
import { RestrictionFlag } from '../../workspaces/entities/workspace-member-suspension.entity';
import { getSenderId, broadcastToChannel, checkActionBlocked } from './gateway-helpers';
import { Repository } from 'typeorm';
import { WorkspaceMemberSuspension } from '../../workspaces/entities/workspace-member-suspension.entity';
import { Channel } from '../../channels/entities/channel.entity';
import { dispatchMentionNotifications } from './mention-notification.handler';

export async function handleMessageCreate(
    client: Socket, server: Server, payload: any,
    messagesService: MessagesFacadeService,
    suspensionsRepo: Repository<WorkspaceMemberSuspension>,
    channelRepo: Repository<Channel>,
) {
    const senderId = getSenderId(client);
    if (!senderId) { client.emit('ERROR', { event: 'MESSAGE_CREATE', message: 'Unauthorized: invalid or missing token.' }); return; }
    if (await checkActionBlocked(suspensionsRepo, channelRepo, senderId, payload.channel_id, RestrictionFlag.CHANNEL_CHAT)) {
        client.emit('ERROR', { event: 'MESSAGE_CREATE', message: 'You are restricted from sending messages in this workspace.' }); return;
    }
    let created: any;
    try {
        created = await messagesService.createMessage({ sender_id: senderId, channel_id: payload.channel_id, parent_id: payload.parent_id ?? null, content: payload.content ?? '' });
    } catch (err: any) { client.emit('ERROR', { event: 'MESSAGE_CREATE', message: err?.message ?? 'Failed to create message' }); return; }
    if (Array.isArray(payload.files) && payload.files.length > 0) {
        for (const file of payload.files) {
            try { await messagesService.createFile({ path: file.path, message_id: created.id, creator_id: senderId, original_name: file.originalName ?? null, mimetype: file.mimetype ?? null }); }
            catch (err: any) { console.error('Failed to save file record:', err?.message); }
        }
    }
    client.emit('MESSAGE_CREATED', created);
    const messages = await messagesService.getChannelMessages(payload.channel_id);
    broadcastToChannel(server, payload.channel_id, 'MESSAGE_SEND', messages);
    const fullMessage = messages.find((m: any) => m.id === created.id) ?? created;
    broadcastToChannel(server, payload.channel_id, 'SEND_MESSAGE', fullMessage);
    if (created.parent_id) {
        const preview = await messagesService.getThreadPreview(created.parent_id);
        broadcastToChannel(server, payload.channel_id, 'MESSAGE_THREAD_PREVIEW', preview);
    }
    await dispatchMentionNotifications(client, server, created, payload, senderId, messagesService, channelRepo);
}

export async function handleMessageUpdate(
    client: Socket, server: Server,
    payload: { id: number; content: string; channel_id: number },
    messagesService: MessagesFacadeService,
) {
    const senderId = getSenderId(client);
    if (!senderId) { client.emit('ERROR', { event: 'MESSAGE_UPDATE', message: 'Unauthorized' }); return; }
    const updated = await messagesService.updateMessage(payload);
    broadcastToChannel(server, payload.channel_id, 'MESSAGE_UPDATED', updated);
    const messages = await messagesService.getChannelMessages(payload.channel_id);
    broadcastToChannel(server, payload.channel_id, 'MESSAGE_SEND', messages);
    if (updated && (updated as any).parent_id) {
        const threadMessages = await messagesService.getThreadMessages((updated as any).parent_id);
        broadcastToChannel(server, payload.channel_id, 'MESSAGE_SEND', threadMessages);
    }
}

export async function handleMessageDelete(
    client: Socket, server: Server,
    payload: { id: number; channel_id?: number },
    messagesService: MessagesFacadeService,
) {
    const senderId = getSenderId(client);
    if (!senderId) { client.emit('ERROR', { event: 'MESSAGE_DELETE', message: 'Unauthorized' }); return; }
    const msgBefore = await messagesService.findMessageById(payload.id);
    const result = await messagesService.deleteMessage(payload);
    const channelId = payload.channel_id ?? result.channel_id;
    broadcastToChannel(server, channelId, 'MESSAGE_DELETED', result);
    const messages = await messagesService.getChannelMessages(channelId);
    broadcastToChannel(server, channelId, 'MESSAGE_SEND', messages);
    if (msgBefore?.parent_id) {
        const threadMessages = await messagesService.getThreadMessages(msgBefore.parent_id);
        broadcastToChannel(server, channelId, 'MESSAGE_SEND', threadMessages);
        const preview = await messagesService.getThreadPreview(msgBefore.parent_id);
        broadcastToChannel(server, channelId, 'MESSAGE_THREAD_PREVIEW', preview);
    }
}
