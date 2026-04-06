import { Server } from 'socket.io';
import { MessagesFacadeService, buildForwardContent } from '../services/messages-facade.service';
import { broadcastToChannel } from './gateway-helpers';

export async function processScheduledMessages(
    server: Server,
    messagesService: MessagesFacadeService,
): Promise<void> {
    try {
        const due = await messagesService.getDueScheduledMessages();
        for (const scheduled of due) {
            try {
                const combined = buildForwardContent(
                    scheduled.forwarded_content,
                    scheduled.forwarded_from,
                    scheduled.content,
                );
                const created = await messagesService.createMessage({
                    sender_id: scheduled.sender_id,
                    channel_id: scheduled.channel_id,
                    parent_id: null,
                    content: combined,
                });
                await messagesService.markScheduledDelivered(scheduled.id);
                const messages = await messagesService.getChannelMessages(scheduled.channel_id);
                broadcastToChannel(server, scheduled.channel_id, 'MESSAGE_SEND', messages);
                const fullMessage = messages.find((m: any) => m.id === created.id) ?? created;
                broadcastToChannel(server, scheduled.channel_id, 'SEND_MESSAGE', fullMessage);
            } catch (err: any) {
                console.error('Failed to deliver scheduled message', scheduled.id, err?.message);
            }
        }
    } catch (err: any) {
        console.error('processScheduledMessages error:', err?.message);
    }
}
