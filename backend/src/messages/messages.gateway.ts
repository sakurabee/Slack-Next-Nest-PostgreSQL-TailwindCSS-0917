import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MessagesService } from './messages.service';
import { UsersService } from '../users/users.service';
import { WorkspaceMemberSuspension, RestrictionFlag, isActionBlocked } from '../workspaces/entities/workspace-member-suspension.entity';
import { Channel } from '../channels/entities/channel.entity';
import { SocketStateService } from '../shared/socket-state.service';

@WebSocketGateway({
  cors: { origin: true, credentials: true },
})
export class MessagesGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  constructor(
    private readonly messagesService: MessagesService,
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
    @InjectRepository(WorkspaceMemberSuspension)
    private readonly suspensionsRepo: Repository<WorkspaceMemberSuspension>,
    @InjectRepository(Channel)
    private readonly channelRepo: Repository<Channel>,
    private readonly socketStateService: SocketStateService,
  ) { }

  afterInit(server: Server) {
    this.socketStateService.setServer(server);
  }

  /** Verify JWT on connect; store sender_id on the socket for all handlers. */
  handleConnection(client: Socket) {
    try {
      const token =
        (client.handshake.auth as any)?.token ||
        client.handshake.headers?.authorization?.replace('Bearer ', '');

      if (token) {
        const payload = this.jwtService.verify(token) as any;
        (client as any).senderId = Number(payload.sub);
      }
    } catch {
      // No valid token — senderId stays undefined; handlers will reject writes.
    }
    client.emit('CONNECTED', { ok: true });
    // Join personal room for mention notifications
    const sid = this.getSenderId(client);
    if (sid) client.join(this.getUserRoom(sid));
  }

  async handleDisconnect(client: Socket) {
    const senderId = this.getSenderId(client);
    if (senderId) {
      await this.usersService.updateStatus(senderId, 'offline');
      this.server.emit('USER_STATUS_CHANGED', { user_id: senderId, status: 'offline' });
    }
  }

  private getSenderId(client: Socket): number | null {
    const id = (client as any).senderId;
    return typeof id === 'number' && !isNaN(id) ? id : null;
  }

  private getChannelRoom(channelId: number) {
    return `channel:${channelId}`;
  }

  private getUserRoom(userId: number) {
    return `user:${userId}`;
  }

  private broadcastToChannel(channelId: number, event: string, payload: unknown) {
    this.server.to(this.getChannelRoom(channelId)).emit(event, payload);
  }

  /** Returns true if the given action is blocked for the user in the workspace that owns the channel */
  private async isActionBlocked(userId: number, channelId: number, flag: RestrictionFlag): Promise<boolean> {
    const channel = await this.channelRepo.findOne({ where: { id: channelId }, select: { workspace_id: true, isDM: true } });
    if (!channel) return false;
    const suspension = await this.suspensionsRepo.findOne({
      where: { workspace_id: channel.workspace_id, user_id: userId },
    });
    if (!suspension) return false;
    if (suspension.expires_at !== null && suspension.expires_at <= new Date()) {
      await this.suspensionsRepo.remove(suspension);
      return false;
    }
    // For DM channels, check DM flag (or ALL)
    if (channel.isDM) {
      return isActionBlocked(suspension.flags, RestrictionFlag.DM);
    }
    return isActionBlocked(suspension.flags, flag);
  }

  @SubscribeMessage('MESSAGE_CREATE')
  async messageCreate(@ConnectedSocket() client: Socket, @MessageBody() payload: any) {
    const senderId = this.getSenderId(client);
    if (!senderId) {
      client.emit('ERROR', { event: 'MESSAGE_CREATE', message: 'Unauthorized: invalid or missing token. Please log in again.' });
      return;
    }

    // Check if the user is blocked from sending messages in this channel
    if (await this.isActionBlocked(senderId, payload.channel_id, RestrictionFlag.CHANNEL_CHAT)) {
      client.emit('ERROR', { event: 'MESSAGE_CREATE', message: 'You are restricted from sending messages in this workspace.' });
      return;
    }

    let created: any;
    try {
      created = await this.messagesService.createMessage({
        sender_id: senderId,          // always from verified JWT, never from client
        channel_id: payload.channel_id,
        parent_id: payload.parent_id ?? null,
        content: payload.content ?? '',
      });
    } catch (err: any) {
      client.emit('ERROR', { event: 'MESSAGE_CREATE', message: err?.message ?? 'Failed to create message' });
      return;
    }

    if (Array.isArray(payload.files) && payload.files.length > 0) {
      for (const file of payload.files) {
        try {
          await this.messagesService.createFile({
            path: file.path,
            message_id: created.id,
            creator_id: senderId,
            original_name: file.originalName ?? null,
            mimetype: file.mimetype ?? null,
          });
        } catch (err: any) {
          console.error('Failed to save file record:', err?.message);
        }
      }
    }

    client.emit('MESSAGE_CREATED', created);
    const messages = await this.messagesService.getChannelMessages(payload.channel_id);
    this.broadcastToChannel(payload.channel_id, 'MESSAGE_SEND', messages);

    // Broadcast the individual new message so other clients can increment unread counts
    const fullMessage = messages.find((m: any) => m.id === created.id) ?? created;
    this.broadcastToChannel(payload.channel_id, 'SEND_MESSAGE', fullMessage);

    // If this is a thread reply, broadcast updated thread preview to the channel
    if (created.parent_id) {
      await this.broadcastThreadPreview(payload.channel_id, created.parent_id);
    }

    // Process @mentions and notify mentioned users
    try {
      const mentionResults = await this.messagesService.processMentions(
        created.id,
        payload.channel_id,
        payload.content ?? '',
      );
      const [channelName, senderName] = await Promise.all([
        this.messagesService.getChannelName(payload.channel_id),
        this.messagesService.getSenderName(senderId),
      ]);
      for (const result of mentionResults) {
        for (const uid of result.userIds) {
          // Don't notify the sender about their own mention
          if (uid === senderId) continue;
          this.server.to(this.getUserRoom(uid)).emit('MENTION_NOTIFY', {
            type: result.type,
            message_id: created.id,
            channel_id: payload.channel_id,
            sender_id: senderId,
            sender_name: senderName,
            channel_name: channelName,
          });
        }
      }
    } catch (err: any) {
      console.error('processMentions error:', err?.message);
    }
  }

  @SubscribeMessage('MESSAGE_GET')
  async messageGet(@ConnectedSocket() client: Socket, @MessageBody() payload: { channel_id: number }) {
    const channelId = Number(payload.channel_id);
    client.join(this.getChannelRoom(channelId));
    const messages = await this.messagesService.getChannelMessages(channelId);
    this.broadcastToChannel(channelId, 'MESSAGE_SEND', messages);
  }

  @SubscribeMessage('MESSAGE_UPDATE')
  async messageUpdate(@ConnectedSocket() client: Socket, @MessageBody() payload: { id: number; content: string; channel_id: number }) {
    const senderId = this.getSenderId(client);
    if (!senderId) { client.emit('ERROR', { event: 'MESSAGE_UPDATE', message: 'Unauthorized' }); return; }
    const updated = await this.messagesService.updateMessage(payload);
    this.broadcastToChannel(payload.channel_id, 'MESSAGE_UPDATED', updated);
    // Refresh top-level messages
    const messages = await this.messagesService.getChannelMessages(payload.channel_id);
    this.broadcastToChannel(payload.channel_id, 'MESSAGE_SEND', messages);
    // If this is a thread reply, also refresh the thread
    if (updated && (updated as any).parent_id) {
      const threadMessages = await this.messagesService.getThreadMessages((updated as any).parent_id);
      this.broadcastToChannel(payload.channel_id, 'MESSAGE_SEND', threadMessages);
    }
  }

  @SubscribeMessage('MESSAGE_DELETE')
  async messageDelete(@ConnectedSocket() client: Socket, @MessageBody() payload: { id: number; channel_id?: number }) {
    const senderId = this.getSenderId(client);
    if (!senderId) { client.emit('ERROR', { event: 'MESSAGE_DELETE', message: 'Unauthorized' }); return; }
    // Fetch the message before deleting so we know its parent_id
    const msgBefore = await this.messagesService.findMessageById(payload.id);
    const result = await this.messagesService.deleteMessage(payload);
    const channelId = payload.channel_id ?? result.channel_id;
    this.broadcastToChannel(channelId, 'MESSAGE_DELETED', result);
    const messages = await this.messagesService.getChannelMessages(channelId);
    this.broadcastToChannel(channelId, 'MESSAGE_SEND', messages);
    // If it was a thread reply, refresh the thread and broadcast updated preview
    if (msgBefore?.parent_id) {
      const threadMessages = await this.messagesService.getThreadMessages(msgBefore.parent_id);
      this.broadcastToChannel(channelId, 'MESSAGE_SEND', threadMessages);
      await this.broadcastThreadPreview(channelId, msgBefore.parent_id);
    }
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

  @SubscribeMessage('MESSAGE_THREAD_PREVIEW_GET')
  async messageThreadPreviewGet(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { parent_id: number; channel_id: number },
  ) {
    const preview = await this.messagesService.getThreadPreview(payload.parent_id);
    client.emit('MESSAGE_THREAD_PREVIEW', preview);
  }

  private async broadcastThreadPreview(channelId: number, parentId: number) {
    const preview = await this.messagesService.getThreadPreview(parentId);
    this.broadcastToChannel(channelId, 'MESSAGE_THREAD_PREVIEW', preview);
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
    const senderId = this.getSenderId(client);
    if (!senderId) { client.emit('ERROR', { event: 'EMOTICON_TOGGLE', message: 'Unauthorized' }); return; }
    const result = await this.messagesService.toggleEmoticon({ ...payload, creator_id: senderId });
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

  @SubscribeMessage('CHANNEL_MEMBERS_GET')
  async channelMembersGet(@ConnectedSocket() client: Socket, @MessageBody() payload: { channel_id: number }) {
    const members = await this.messagesService.getChannelMembers(payload.channel_id);
    client.emit('CHANNEL_MEMBERS', { channel_id: payload.channel_id, members });
  }

  @SubscribeMessage('USER_STATUS_UPDATE')
  async userStatusUpdate(@ConnectedSocket() client: Socket, @MessageBody() payload: { status: string }) {
    const senderId = this.getSenderId(client);
    if (!senderId) return;
    await this.usersService.updateStatus(senderId, payload.status);
    this.server.emit('USER_STATUS_CHANGED', { user_id: senderId, status: payload.status });
  }
}
