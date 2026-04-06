import {
  ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect,
  OnGatewayInit, SubscribeMessage, WebSocketGateway, WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MessagesFacadeService } from './services/messages-facade.service';
import { UsersService } from '../users/users.service';
import { WorkspaceMemberSuspension } from '../workspaces/entities/workspace-member-suspension.entity';
import { Channel } from '../channels/entities/channel.entity';
import { SocketStateService } from '../shared/socket-state.service';
import { getSenderId, getChannelRoom, getUserRoom, broadcastToChannel } from './gateway/gateway-helpers';
import { processScheduledMessages } from './gateway/scheduled-message-processor';
import { handleMessageCreate, handleMessageUpdate, handleMessageDelete } from './gateway/message-event.handlers';
import { handleForwardMessage } from './gateway/forward-message.handler';
import { handleEmoticonCreate, handleEmoticonToggle } from './gateway/emoticon-file.handlers';

@WebSocketGateway({ cors: { origin: true, credentials: true } })
export class MessagesGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server!: Server;

  constructor(
    private readonly messagesService: MessagesFacadeService,
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
    @InjectRepository(WorkspaceMemberSuspension) private readonly suspensionsRepo: Repository<WorkspaceMemberSuspension>,
    @InjectRepository(Channel) private readonly channelRepo: Repository<Channel>,
    private readonly socketStateService: SocketStateService,
  ) { }

  afterInit(server: Server) {
    this.socketStateService.setServer(server);
    let schedulerRunning = false;
    setInterval(async () => {
      if (schedulerRunning) return;
      schedulerRunning = true;
      try {
        await processScheduledMessages(server, this.messagesService);
      } finally {
        schedulerRunning = false;
      }
    }, 30_000);
  }

  handleConnection(client: Socket) {
    try {
      const token = (client.handshake.auth as any)?.token || client.handshake.headers?.authorization?.replace('Bearer ', '');
      if (token) {
        const payload = this.jwtService.verify(token) as any;
        (client as any).senderId = Number(payload.sub);
        const wsId = Number((client.handshake.auth as any)?.workspaceId);
        if (wsId) client.join(`workspace:${wsId}`);
      }
    } catch { /* unauthenticated */ }
    client.emit('CONNECTED', { ok: true });
    const sid = getSenderId(client);
    if (sid) client.join(getUserRoom(sid));
  }

  async handleDisconnect(client: Socket) {
    const senderId = getSenderId(client);
    if (senderId) {
      await this.usersService.updateStatus(senderId, 'offline');
      this.server.emit('USER_STATUS_CHANGED', { user_id: senderId, status: 'offline' });
    }
  }

  @SubscribeMessage('MESSAGE_CREATE')
  async messageCreate(@ConnectedSocket() c: Socket, @MessageBody() p: any) {
    await handleMessageCreate(c, this.server, p, this.messagesService, this.suspensionsRepo, this.channelRepo);
  }

  @SubscribeMessage('MESSAGE_GET')
  async messageGet(@ConnectedSocket() c: Socket, @MessageBody() p: { channel_id: number }) {
    const id = Number(p.channel_id);
    c.join(getChannelRoom(id));
    broadcastToChannel(this.server, id, 'MESSAGE_SEND', await this.messagesService.getChannelMessages(id));
  }

  @SubscribeMessage('MESSAGE_UPDATE')
  async messageUpdate(@ConnectedSocket() c: Socket, @MessageBody() p: { id: number; content: string; channel_id: number }) {
    await handleMessageUpdate(c, this.server, p, this.messagesService);
  }

  @SubscribeMessage('MESSAGE_DELETE')
  async messageDelete(@ConnectedSocket() c: Socket, @MessageBody() p: { id: number; channel_id?: number }) {
    await handleMessageDelete(c, this.server, p, this.messagesService);
  }

  @SubscribeMessage('MESSAGE_THREAD_GET')
  async messageThreadGet(@ConnectedSocket() c: Socket, @MessageBody() p: { parent_id: number; channel_id: number }) {
    c.join(getChannelRoom(p.channel_id));
    broadcastToChannel(this.server, p.channel_id, 'MESSAGE_SEND', await this.messagesService.getThreadMessages(p.parent_id));
  }

  @SubscribeMessage('MESSAGE_THREAD_PREVIEW_GET')
  async messageThreadPreviewGet(@ConnectedSocket() c: Socket, @MessageBody() p: { parent_id: number }) {
    c.emit('MESSAGE_THREAD_PREVIEW', await this.messagesService.getThreadPreview(p.parent_id));
  }

  @SubscribeMessage('EMOTICON_CREATE')
  async emoticonCreate(@ConnectedSocket() c: Socket, @MessageBody() p: any) {
    await handleEmoticonCreate(c, this.server, p, this.messagesService);
  }

  @SubscribeMessage('EMOTICON_TOGGLE')
  async emoticonToggle(@ConnectedSocket() c: Socket, @MessageBody() p: any) {
    await handleEmoticonToggle(c, this.server, p, this.messagesService);
  }

  @SubscribeMessage('FILE_CREATE')
  async fileCreate(@ConnectedSocket() c: Socket, @MessageBody() p: any) {
    c.emit('FILE_CREATE', await this.messagesService.createFile(p));
  }

  @SubscribeMessage('FILE_GET')
  async fileGet(@ConnectedSocket() c: Socket, @MessageBody() p: { message_id: number }) {
    c.emit('FILE_GET', await this.messagesService.getFiles(p.message_id));
  }

  @SubscribeMessage('CHANNEL_MEMBERS_GET')
  async channelMembersGet(@ConnectedSocket() c: Socket, @MessageBody() p: { channel_id: number }) {
    c.emit('CHANNEL_MEMBERS', { channel_id: p.channel_id, members: await this.messagesService.getChannelMembers(p.channel_id) });
  }

  @SubscribeMessage('USER_STATUS_UPDATE')
  async userStatusUpdate(@ConnectedSocket() c: Socket, @MessageBody() p: { status: string }) {
    const senderId = getSenderId(c);
    if (!senderId) return;
    await this.usersService.updateStatus(senderId, p.status);
    this.server.emit('USER_STATUS_CHANGED', { user_id: senderId, status: p.status });
  }

  @SubscribeMessage('JOIN_WORKSPACE')
  joinWorkspace(@ConnectedSocket() c: Socket, @MessageBody() p: { workspace_id: number }) {
    const wsId = Number(p.workspace_id);
    if (wsId) c.join(`workspace:${wsId}`);
  }

  @SubscribeMessage('FORWARD_MESSAGE')
  async forwardMessage(@ConnectedSocket() c: Socket, @MessageBody() p: any) {
    await handleForwardMessage(c, this.server, p, this.messagesService, this.suspensionsRepo, this.channelRepo);
  }
}
