import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { MessagesService } from './messages.service';

@WebSocketGateway({
  cors: { origin: true, credentials: true },
})
export class MessagesGateway implements OnGatewayConnection {
  @WebSocketServer()
  server!: Server;

  constructor(private readonly messagesService: MessagesService) {}

  handleConnection(client: Socket) {
    client.emit('CONNECTED', { ok: true });
  }

  private getChannelRoom(channelId: number) {
    return `channel:${channelId}`;
  }

  // Shared broadcaster for message-related features.
  private broadcastToChannel(channelId: number, event: string, payload: unknown) {
    this.server.to(this.getChannelRoom(channelId)).emit(event, payload);
  }

  @SubscribeMessage('MESSAGE_CREATE')
  async messageCreate(@ConnectedSocket() client: Socket, @MessageBody() payload: any) {
    console.log(payload)
    const created = await this.messagesService.createMessage(payload);
    client.emit('MESSAGE_CREATED', created);

    const messages = await this.messagesService.getChannelMessages(payload.channel_id);
    this.broadcastToChannel(payload.channel_id, 'MESSAGE_SEND', messages);
  }

  @SubscribeMessage('MESSAGE_GET')
  async messageGet(@ConnectedSocket() client: Socket, @MessageBody() payload: { channel_id: number }) {
    const channelId = Number(payload.channel_id);
    client.join(this.getChannelRoom(channelId));

    const messages = await this.messagesService.getChannelMessages(channelId);
    this.broadcastToChannel(channelId, 'MESSAGE_SEND', messages);
  }

  @SubscribeMessage('MESSAGE_UPDATE')
  async messageUpdate(@MessageBody() payload: { id: number; content: string; channel_id: number }) {
    const updated = await this.messagesService.updateMessage(payload);
    this.broadcastToChannel(payload.channel_id, 'MESSAGE_UPDATED', updated);

    const messages = await this.messagesService.getChannelMessages(payload.channel_id);
    this.broadcastToChannel(payload.channel_id, 'MESSAGE_SEND', messages);
  }

  @SubscribeMessage('MESSAGE_DELETE')
  async messageDelete(@MessageBody() payload: { id: number; channel_id?: number }) {
    const result = await this.messagesService.deleteMessage(payload);
    const channelId = payload.channel_id ?? result.channel_id;
    this.broadcastToChannel(channelId, 'MESSAGE_DELETED', result);

    const messages = await this.messagesService.getChannelMessages(channelId);
    this.broadcastToChannel(channelId, 'MESSAGE_SEND', messages);
  }

  @SubscribeMessage('MESSAGE_THREAD_GET')
  async messageThreadGet(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { parent_id: number; channel_id: number },
  ) {
    client.join(this.getChannelRoom(payload.channel_id));
    const messages = await this.messagesService.getThreadMessages(payload.parent_id);
    this.broadcastToChannel(payload.channel_id, 'MESSAGE_SEND', messages);
  }

  @SubscribeMessage('EMOTICON_CREATE')
  async emoticonCreate(@ConnectedSocket() client: Socket, @MessageBody() payload: any) {
    const created = await this.messagesService.createEmoticon(payload);
    client.emit('EMOTICON_CREATED', created);

    const channelId = await this.messagesService.getChannelForMessage(payload.message_id);
    const messages = await this.messagesService.getChannelMessages(channelId);
    this.broadcastToChannel(channelId, 'MESSAGE_SEND', messages);
  }

  @SubscribeMessage('EMOTICON_TOGGLE')
  async emoticonToggle(@ConnectedSocket() client: Socket, @MessageBody() payload: any) {
    const result = await this.messagesService.toggleEmoticon(payload);
    const channelId = await this.messagesService.getChannelForMessage(payload.message_id);
    client.emit('EMOTICON_TOGGLED', { ...result, channel_id: channelId });

    const messages = await this.messagesService.getChannelMessages(channelId);
    this.broadcastToChannel(channelId, 'MESSAGE_SEND', messages);
  }

  @SubscribeMessage('FILE_CREATE')
  async fileCreate(@ConnectedSocket() client: Socket, @MessageBody() payload: any) {
    const created = await this.messagesService.createFile(payload);
    client.emit('FILE_CREATE', created);
  }

  @SubscribeMessage('FILE_GET')
  async fileGet(@ConnectedSocket() client: Socket, @MessageBody() payload: { message_id: number }) {
    const files = await this.messagesService.getFiles(payload.message_id);
    client.emit('FILE_GET', files);
  }
}
