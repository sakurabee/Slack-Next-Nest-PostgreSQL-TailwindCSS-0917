import { Socket, Server } from 'socket.io';
import { MessagesFacadeService } from '../services/messages-facade.service';
import { getSenderId, broadcastToChannel } from './gateway-helpers';

export async function handleEmoticonCreate(client: Socket, server: Server, payload: any, messagesService: MessagesFacadeService) {
    const created = await messagesService.createEmoticon(payload);
    client.emit('EMOTICON_CREATED', created);
    const channelId = await messagesService.getChannelForMessage(payload.message_id);
    broadcastToChannel(server, channelId, 'MESSAGE_SEND', await messagesService.getChannelMessages(channelId));
}

export async function handleEmoticonToggle(client: Socket, server: Server, payload: any, messagesService: MessagesFacadeService) {
    const senderId = getSenderId(client);
    if (!senderId) { client.emit('ERROR', { event: 'EMOTICON_TOGGLE', message: 'Unauthorized' }); return; }
    const result = await messagesService.toggleEmoticon({ ...payload, creator_id: senderId });
    const channelId = await messagesService.getChannelForMessage(payload.message_id);
    client.emit('EMOTICON_TOGGLED', { ...result, channel_id: channelId });
    broadcastToChannel(server, channelId, 'MESSAGE_SEND', await messagesService.getChannelMessages(channelId));
}
