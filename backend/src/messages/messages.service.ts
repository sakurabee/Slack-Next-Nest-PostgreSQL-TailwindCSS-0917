import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, In, ILike, LessThanOrEqual, Repository } from 'typeorm';
import { Message } from './entities/message.entity';
import { Emoticon } from './entities/emoticon.entity';
import { FileEntity } from './entities/file.entity';
import { Mention, MentionType } from './entities/mention.entity';
import { Bookmark } from './entities/bookmark.entity';
import { ScheduledMessage } from './entities/scheduled-message.entity';
import { Channel } from '../channels/entities/channel.entity';
import { User } from '../users/entities/user.entity';
import { Workspace } from '../workspaces/entities/workspace.entity';

type CreateMessagePayload = {
  sender_id: number;
  channel_id: number;
  parent_id?: number | null;
  content: string;
};

type UpdateMessagePayload = {
  id: number;
  content: string;
};

type DeleteMessagePayload = {
  id: number;
};

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(Message)
    private readonly messageRepository: Repository<Message>,
    @InjectRepository(Emoticon)
    private readonly emoticonRepository: Repository<Emoticon>,
    @InjectRepository(FileEntity)
    private readonly fileRepository: Repository<FileEntity>,
    @InjectRepository(Mention)
    private readonly mentionRepository: Repository<Mention>,
    @InjectRepository(Bookmark)
    private readonly bookmarkRepository: Repository<Bookmark>,
    @InjectRepository(ScheduledMessage)
    private readonly scheduledMessageRepository: Repository<ScheduledMessage>,
    @InjectRepository(Channel)
    private readonly channelRepository: Repository<Channel>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Workspace)
    private readonly workspaceRepository: Repository<Workspace>,
  ) { }

  private publicUser(user: User | null | undefined) {
    if (!user) return undefined;
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      display_name: user.display_name,
      avatar: user.avatar,
      status: user.status,
    };
  }

  private mapMessageForClient(m: Message) {
    return {
      id: m.id,
      sender_id: m.sender_id,
      channel_id: m.channel_id,
      parent_id: m.parent_id,
      content: m.content,
      created_at: m.created_at,
      updated_at: m.updated_at,
      sender: this.publicUser(m.sender),
      emoticons: (m.emoticons ?? []).map((e) => ({
        id: e.id,
        message_id: e.message_id,
        code: e.code,
        creator_id: e.creator_id,
        created_at: e.created_at,
        updated_at: e.updated_at,
        creator: this.publicUser(e.creator),
      })),
      files: (m.files ?? []).map((f) => ({
        id: f.id,
        message_id: f.message_id,
        url: f.path,
        name: f.original_name ?? f.path.split('/').pop() ?? 'file',
        mime_type: f.mimetype ?? 'application/octet-stream',
      })),
    };
  }

  /** Get visible channels for a user within a workspace */
  private async getVisibleChannels(userId: number, workspaceId: number) {
    const all = await this.channelRepository.find({
      where: { workspace_id: workspaceId },
      relations: { members: true, creator: true },
      order: { created_at: 'ASC' },
    });

    return all.filter((c) => {
      if (c.isDM) return (c.members ?? []).some((m) => m.id === userId);
      if (c.isPrivate) {
        return (c.members ?? []).some((m) => m.id === userId) ||
          (c.creator?.id != null && Number(c.creator.id) === userId);
      }
      return true;
    });
  }

  async createMessage(payload: CreateMessagePayload) {
    const message = this.messageRepository.create({
      sender_id: payload.sender_id,
      channel_id: payload.channel_id,
      parent_id: payload.parent_id ?? null,
      content: payload.content,
    });
    return this.messageRepository.save(message);
  }

  async getChannelMessages(channelId: number) {
    const rows = await this.messageRepository.find({
      where: { channel_id: channelId, parent_id: IsNull() },
      relations: {
        sender: true,
        emoticons: { creator: true },
        files: true,
      },
      order: { created_at: 'ASC' },
    });
    return rows.map((m) => this.mapMessageForClient(m));
  }

  async getThreadPreview(parentId: number) {
    const replies = await this.messageRepository.find({
      where: { parent_id: parentId },
      relations: { sender: true },
      order: { created_at: 'ASC' },
    });

    const replyCount = replies.length;
    const latestReply = replies[replies.length - 1] ?? null;

    // Distinct participants (unique sender_ids), preserving order of first appearance
    const seen = new Set<number>();
    const participants: { id: number; avatar: string | null; name: string }[] = [];
    for (const r of replies) {
      if (!seen.has(r.sender_id)) {
        seen.add(r.sender_id);
        participants.push({
          id: r.sender_id,
          avatar: r.sender?.avatar ?? null,
          name: r.sender?.display_name ?? r.sender?.name ?? 'Unknown',
        });
      }
    }

    return {
      parent_id: parentId,
      reply_count: replyCount,
      participants,
      latest_reply_at: latestReply?.created_at ?? null,
    };
  }

  async getThreadMessages(parentId: number) {
    const rows = await this.messageRepository.find({
      where: { parent_id: parentId },
      relations: {
        sender: true,
        emoticons: { creator: true },
        files: true,
      },
      order: { created_at: 'ASC' },
    });
    return rows.map((m) => this.mapMessageForClient(m));
  }

  async updateMessage(payload: UpdateMessagePayload) {
    const message = await this.messageRepository.findOne({ where: { id: payload.id } });
    if (!message) throw new NotFoundException('Message not found');
    message.content = payload.content;
    return this.messageRepository.save(message);
  }

  async findMessageById(id: number) {
    return this.messageRepository.findOne({ where: { id } });
  }

  async deleteMessage(payload: DeleteMessagePayload) {
    const message = await this.messageRepository.findOne({ where: { id: payload.id } });
    if (!message) throw new NotFoundException('Message not found');
    await this.messageRepository.remove(message);
    return { deleted: true, id: payload.id, channel_id: message.channel_id };
  }

  async deleteAllChannelMessages(channelId: number, requesterId: number) {
    const channel = await this.channelRepository.findOne({
      where: { id: channelId },
      relations: { creator: true },
    });
    if (!channel) throw new NotFoundException('Channel not found');

    // Allow channel creator OR workspace admin (workspace creator)
    const isChannelCreator = channel.creator?.id === requesterId;
    const isWorkspaceAdmin = await this.isWorkspaceAdmin(channel.workspace_id, requesterId);
    if (!isChannelCreator && !isWorkspaceAdmin) {
      throw new BadRequestException('Only the channel creator or workspace admin can delete all messages');
    }

    // Fetch all message ids for this channel first
    const messages = await this.messageRepository.find({
      where: { channel_id: channelId },
      select: { id: true },
    });

    if (messages.length > 0) {
      const ids = messages.map((m) => m.id);
      // Delete child records first to avoid FK violations on DBs without cascade DDL applied
      await this.mentionRepository.delete({ message_id: In(ids) });
      await this.emoticonRepository.delete({ message_id: In(ids) });
      await this.fileRepository.delete({ message_id: In(ids) });
      await this.messageRepository.delete({ channel_id: channelId });
    }

    return { deleted: true, channel_id: channelId };
  }

  /** Delete a single message — allowed for: message sender, channel creator, workspace admin */
  async deleteMessageAsAdmin(messageId: number, requesterId: number) {
    const message = await this.messageRepository.findOne({ where: { id: messageId } });
    if (!message) throw new NotFoundException('Message not found');

    if (message.sender_id === requesterId) {
      // Own message — always allowed
      await this.messageRepository.remove(message);
      return { deleted: true, id: messageId, channel_id: message.channel_id };
    }

    // Check if requester is channel creator or workspace admin
    const channel = await this.channelRepository.findOne({
      where: { id: message.channel_id },
      relations: { creator: true },
    });
    const isChannelCreator = channel?.creator?.id === requesterId;
    const isWorkspaceAdmin = channel ? await this.isWorkspaceAdmin(channel.workspace_id, requesterId) : false;

    if (!isChannelCreator && !isWorkspaceAdmin) {
      throw new BadRequestException('You do not have permission to delete this message');
    }

    await this.messageRepository.remove(message);
    return { deleted: true, id: messageId, channel_id: message.channel_id };
  }

  /** Check if a user is the workspace admin (workspace creator) */
  private async isWorkspaceAdmin(workspaceId: number, userId: number): Promise<boolean> {
    if (!workspaceId || !userId) return false;
    const workspace = await this.workspaceRepository.findOne({
      where: { id: workspaceId },
      select: { creator_id: true },
    });
    return workspace?.creator_id === userId;
  }

  async createEmoticon(payload: { code: number; message_id: number; creator_id: number }) {
    const emoticon = this.emoticonRepository.create(payload);
    return this.emoticonRepository.save(emoticon);
  }

  async toggleEmoticon(payload: { code: number; message_id: number; creator_id: number }) {
    const existing = await this.emoticonRepository.findOne({
      where: {
        message_id: payload.message_id,
        code: payload.code,
        creator_id: payload.creator_id,
      },
    });
    if (existing) {
      await this.emoticonRepository.remove(existing);
      return { action: 'removed' as const, id: existing.id, message_id: payload.message_id };
    }
    const created = await this.createEmoticon(payload);
    return { action: 'added' as const, id: created.id, message_id: payload.message_id };
  }

  async createFile(payload: { path: string; message_id: number; creator_id: number; original_name?: string; mimetype?: string }) {
    const file = this.fileRepository.create({
      path: payload.path,
      message_id: payload.message_id,
      creator_id: payload.creator_id,
      original_name: payload.original_name ?? null,
      mimetype: payload.mimetype ?? null,
    });
    return this.fileRepository.save(file);
  }

  async getFiles(messageId: number) {
    return this.fileRepository.find({ where: { message_id: messageId }, order: { created_at: 'ASC' } });
  }

  async getChannelForMessage(messageId: number) {
    const message = await this.messageRepository.findOne({ where: { id: messageId } });
    if (!message) throw new NotFoundException('Message not found');
    return message.channel_id;
  }

  async getChannelMemberIds(channelId: number) {
    const channel = await this.channelRepository.findOne({
      where: { id: channelId },
      relations: { members: true },
    });
    if (!channel) return [];
    return (channel.members ?? []).map((member) => member.id);
  }

  async processMentions(
    messageId: number,
    channelId: number,
    content: string,
    senderId?: number,
  ): Promise<{ type: MentionType; userIds: number[]; notifyType?: string }[]> {
    const results: { type: MentionType; userIds: number[]; notifyType?: string }[] = [];

    // Load channel with members and workspace creator info
    const channel = await this.channelRepository.findOne({
      where: { id: channelId },
      relations: { members: true },
    });

    const workspaceId = channel?.workspace_id;

    // Resolve workspace creator id for @everyone vs @here distinction
    let workspaceCreatorId: number | null = null;
    if (workspaceId) {
      const wsChannels = await this.channelRepository.find({
        where: { workspace_id: workspaceId, name: 'general' },
        relations: { creator: true },
      });
      workspaceCreatorId = wsChannels[0]?.creator?.id ?? null;
    }

    if (/@everyone\b/.test(content)) {
      let ids: number[] = [];
      if (workspaceId) {
        const wsChannels = await this.channelRepository.find({
          where: { workspace_id: workspaceId, name: 'general' },
          relations: { members: true },
        });
        const generalChannel = wsChannels[0];
        ids = (generalChannel?.members ?? []).map((u) => u.id);
      }
      if (ids.length === 0) {
        const allUsers = await this.userRepository.find();
        ids = allUsers.map((u) => u.id);
      }
      await this.mentionRepository.save(
        ids.map((uid) => this.mentionRepository.create({ message_id: messageId, mentioned_user_id: uid, type: 'everyone' })),
      );
      results.push({ type: 'everyone', userIds: ids, notifyType: 'everyone' });
    }

    if (/@channel\b/.test(content)) {
      const members = await this.getChannelMemberIds(channelId);
      await this.mentionRepository.save(
        members.map((uid) => this.mentionRepository.create({ message_id: messageId, mentioned_user_id: uid, type: 'channel' })),
      );
      results.push({ type: 'channel', userIds: members, notifyType: 'channel' });
    }

    // @here — notify only online channel members
    if (/@here\b/.test(content)) {
      const channelMembers = channel?.members ?? [];
      const onlineIds = channelMembers
        .filter((u) => u.status === 'online' || u.status === 'away')
        .map((u) => u.id);
      if (onlineIds.length > 0) {
        await this.mentionRepository.save(
          onlineIds.map((uid) => this.mentionRepository.create({ message_id: messageId, mentioned_user_id: uid, type: 'channel' })),
        );
        results.push({ type: 'channel', userIds: onlineIds, notifyType: 'here' });
      }
    }

    // @username mentions — match against display_name and name, with and without spaces
    const userMentionRegex = /@([\w.-]+)/g;
    const names = new Set<string>();
    let m: RegExpExecArray | null;
    while ((m = userMentionRegex.exec(content)) !== null) {
      const tag = m[1].toLowerCase();
      if (tag === 'channel' || tag === 'everyone' || tag === 'here') continue;
      names.add(tag);
    }

    if (names.size > 0) {
      const channelMembers = channel?.members ?? [];
      const matched: number[] = [];
      for (const member of channelMembers) {
        const displayName = (member.display_name ?? member.name ?? '').toLowerCase();
        // Match with spaces removed (e.g. "John Doe" → "johndoe")
        const nameNoSpaces = displayName.replace(/\s+/g, '');
        // Match with spaces replaced by dots or dashes
        const nameDot = displayName.replace(/\s+/g, '.');
        const nameDash = displayName.replace(/\s+/g, '-');
        // Also match first word only (first name)
        const firstName = displayName.split(/\s+/)[0];

        if (
          names.has(displayName) ||
          names.has(nameNoSpaces) ||
          names.has(nameDot) ||
          names.has(nameDash) ||
          names.has(firstName)
        ) {
          matched.push(member.id);
          await this.mentionRepository.save(
            this.mentionRepository.create({ message_id: messageId, mentioned_user_id: member.id, type: 'user' }),
          );
        }
      }
      if (matched.length > 0) results.push({ type: 'user', userIds: matched, notifyType: 'user' });
    }

    return results;
  }

  async getUnreadMentions(userId: number) {
    return this.mentionRepository.find({
      where: { mentioned_user_id: userId, is_read: false },
      relations: { message: true },
      order: { created_at: 'DESC' },
    });
  }

  async markMentionsRead(userId: number, messageId?: number) {
    const where: any = { mentioned_user_id: userId, is_read: false };
    if (messageId) where.message_id = messageId;
    await this.mentionRepository.update(where, { is_read: true });
  }

  async getWorkspaceFiles(userId: number, workspaceId: number) {
    const visibleChannels = await this.getVisibleChannels(userId, workspaceId);
    if (visibleChannels.length === 0) return [];

    const channelIds = visibleChannels.map((c) => c.id);
    const channelMap = new Map(visibleChannels.map((c) => [c.id, c]));

    // Files uploaded in the last 7 days
    const since = new Date();
    since.setDate(since.getDate() - 7);

    const files = await this.fileRepository
      .createQueryBuilder('f')
      .innerJoinAndSelect('f.message', 'm')
      .innerJoinAndSelect('f.creator', 'u')
      .where('m.channel_id IN (:...ids)', { ids: channelIds })
      .andWhere('f.created_at >= :since', { since })
      .orderBy('f.created_at', 'DESC')
      .getMany();

    return files.map((f) => {
      const ch = channelMap.get(f.message.channel_id);
      return {
        id: f.id,
        message_id: f.message_id,
        channel_id: f.message.channel_id,
        channel_name: ch?.name ?? '',
        is_dm: ch?.isDM ?? false,
        url: f.path,
        name: f.original_name ?? f.path.split('/').pop() ?? 'file',
        mime_type: f.mimetype ?? 'application/octet-stream',
        creator_name: f.creator?.display_name ?? f.creator?.name ?? 'Unknown',
        creator_avatar: f.creator?.avatar ?? null,
        created_at: f.created_at,
      };
    });
  }

  async getChannelName(channelId: number): Promise<string> {
    const channel = await this.channelRepository.findOne({ where: { id: channelId } });
    return channel?.name ?? 'unknown channel';
  }

  async getSenderName(userId: number): Promise<string> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    return user?.display_name ?? user?.name ?? 'Unknown';
  }

  /** Returns the creator_id of the workspace that owns the given channel, or null. */
  async getWorkspaceCreatorId(channelId: number): Promise<number | null> {
    const channel = await this.channelRepository.findOne({ where: { id: channelId }, select: { workspace_id: true } });
    if (!channel?.workspace_id) return null;
    // Find the general channel creator as workspace admin proxy
    const general = await this.channelRepository.findOne({
      where: { workspace_id: channel.workspace_id, name: 'general' },
      relations: { creator: true },
    });
    return general?.creator?.id ?? null;
  }

  async getChannelMembers(channelId: number) {
    const channel = await this.channelRepository.findOne({
      where: { id: channelId },
      relations: { members: true },
    });
    return (channel?.members ?? []).map((u) => ({
      id: u.id,
      name: u.name,
      display_name: u.display_name,
      avatar: u.avatar,
      status: u.status,
    }));
  }

  async getThreadedMessages(userId: number, workspaceId: number) {
    const visibleChannels = await this.getVisibleChannels(userId, workspaceId);
    if (visibleChannels.length === 0) return [];

    const channelIds = visibleChannels.map((c) => c.id);
    const channelMap = new Map(visibleChannels.map((c) => [c.id, c]));

    const replyRows = await this.messageRepository
      .createQueryBuilder('r')
      .select('DISTINCT r.parent_id', 'parent_id')
      .where('r.parent_id IS NOT NULL')
      .getRawMany<{ parent_id: number }>();

    const parentIdsWithReplies = replyRows
      .map((row) => Number(row.parent_id))
      .filter((id) => !Number.isNaN(id) && id > 0);

    if (parentIdsWithReplies.length === 0) return [];

    const parents = await this.messageRepository.find({
      where: {
        id: In(parentIdsWithReplies),
        channel_id: In(channelIds),
        parent_id: IsNull(),
      },
      relations: { sender: true },
      order: { created_at: 'DESC' },
    });

    if (parents.length === 0) return [];

    const parentIds = parents.map((p) => p.id);

    const latestReplies = await this.messageRepository
      .createQueryBuilder('r')
      .innerJoin(
        (qb: any) =>
          qb
            .select('sub.parent_id', 'pid')
            .addSelect('MAX(sub.id)', 'max_id')
            .from(Message, 'sub')
            .where('sub.parent_id IN (:...pids)', { pids: parentIds })
            .groupBy('sub.parent_id'),
        'lr',
        'lr.pid = r.parent_id AND lr.max_id = r.id',
      )
      .leftJoinAndSelect('r.sender', 'sender')
      .getMany();

    const replyCounts = await this.messageRepository
      .createQueryBuilder('r')
      .select('r.parent_id', 'parent_id')
      .addSelect('COUNT(r.id)', 'count')
      .where('r.parent_id IN (:...pids)', { pids: parentIds })
      .groupBy('r.parent_id')
      .getRawMany<{ parent_id: number; count: string }>();

    const replyCountMap = new Map(replyCounts.map((rc) => [Number(rc.parent_id), Number(rc.count)]));
    const latestReplyMap = new Map(latestReplies.map((r) => [r.parent_id, r]));

    return parents.map((p) => {
      const ch = channelMap.get(p.channel_id);
      const latestReply = latestReplyMap.get(p.id);
      return {
        id: p.id,
        channel_id: p.channel_id,
        channel_name: ch?.name ?? '',
        is_dm: ch?.isDM ?? false,
        content: p.content,
        sender_id: p.sender_id,
        sender_name: p.sender?.display_name ?? p.sender?.name ?? 'Unknown',
        sender_avatar: p.sender?.avatar ?? null,
        created_at: p.created_at,
        reply_count: replyCountMap.get(p.id) ?? 0,
        latest_reply: latestReply ? {
          id: latestReply.id,
          content: latestReply.content,
          sender_name: latestReply.sender?.display_name ?? latestReply.sender?.name ?? 'Unknown',
          sender_avatar: latestReply.sender?.avatar ?? null,
          created_at: latestReply.created_at,
        } : null,
      };
    });
  }

  async getSentMessages(userId: number, workspaceId: number) {
    const visibleChannels = await this.getVisibleChannels(userId, workspaceId);
    if (visibleChannels.length === 0) return [];

    const channelIds = visibleChannels.map((c) => c.id);
    const channelMap = new Map(visibleChannels.map((c) => [c.id, c]));

    const rows = await this.messageRepository.find({
      where: { sender_id: userId, channel_id: In(channelIds), parent_id: IsNull() },
      relations: { sender: true },
      order: { created_at: 'DESC' },
    });

    return rows.map((m) => {
      const ch = channelMap.get(m.channel_id);
      return {
        id: m.id,
        channel_id: m.channel_id,
        channel_name: ch?.name ?? '',
        is_dm: ch?.isDM ?? false,
        content: m.content,
        sender_id: m.sender_id,
        sender_name: m.sender?.display_name ?? m.sender?.name ?? 'Unknown',
        sender_avatar: m.sender?.avatar ?? null,
        created_at: m.created_at,
      };
    });
  }

  async getActivityFeed(userId: number, workspaceId: number) {
    const visibleChannels = await this.getVisibleChannels(userId, workspaceId);
    if (visibleChannels.length === 0) return [];

    const channelIds = visibleChannels.map((c) => c.id);
    const channelMap = new Map(visibleChannels.map((c) => [c.id, c]));

    const rows = await this.messageRepository
      .createQueryBuilder('m')
      .innerJoin(
        (qb: any) =>
          qb
            .select('sub.channel_id', 'cid')
            .addSelect('MAX(sub.id)', 'max_id')
            .from(Message, 'sub')
            .where('sub.channel_id IN (:...ids)', { ids: channelIds })
            .andWhere('sub.parent_id IS NULL')
            .groupBy('sub.channel_id'),
        'latest',
        'latest.cid = m.channel_id AND latest.max_id = m.id',
      )
      .leftJoinAndSelect('m.sender', 'sender')
      .leftJoinAndSelect('m.emoticons', 'emoticons')
      .orderBy('m.created_at', 'DESC')
      .getMany();

    return rows.map((m) => {
      const ch = channelMap.get(m.channel_id);
      return {
        id: m.id,
        channel_id: m.channel_id,
        channel_name: ch?.name ?? '',
        is_dm: ch?.isDM ?? false,
        sender_id: m.sender_id,
        sender_name: m.sender?.display_name ?? m.sender?.name ?? 'Unknown',
        sender_avatar: m.sender?.avatar ?? null,
        content: m.content,
        created_at: m.created_at,
        emoticon_count: (m.emoticons ?? []).length,
      };
    });
  }

  async searchMessages(userId: number, workspaceId: number, query: string) {
    const visibleChannels = await this.getVisibleChannels(userId, workspaceId);
    if (visibleChannels.length === 0) return [];

    const channelIds = visibleChannels.map((c) => c.id);
    const channelMap = new Map(visibleChannels.map((c) => [c.id, c]));

    const rows = await this.messageRepository.find({
      where: channelIds.map((id) => ({ channel_id: id, content: ILike(`%${query}%`) })),
      relations: { sender: true },
      order: { created_at: 'DESC' },
      take: 50,
    });

    return rows.map((m) => {
      const ch = channelMap.get(m.channel_id);
      return {
        id: m.id,
        message_id: m.id,
        channel_id: m.channel_id,
        channel_name: ch?.name ?? '',
        is_dm: ch?.isDM ?? false,
        content: m.content,
        sender_id: m.sender_id,
        sender_name: m.sender?.display_name ?? m.sender?.name ?? 'Unknown',
        sender_avatar: m.sender?.avatar ?? null,
        created_at: m.created_at,
      };
    });
  }

  // ── Bookmarks ──────────────────────────────────────────────────────────────

  /** Toggle bookmark: add if not exists, remove if exists. Returns new state. */
  async toggleBookmark(userId: number, messageId: number): Promise<{ bookmarked: boolean }> {
    const existing = await this.bookmarkRepository.findOne({
      where: { user_id: userId, message_id: messageId },
    });
    if (existing) {
      await this.bookmarkRepository.remove(existing);
      return { bookmarked: false };
    }
    const bookmark = this.bookmarkRepository.create({ user_id: userId, message_id: messageId });
    await this.bookmarkRepository.save(bookmark);
    return { bookmarked: true };
  }

  /** Get all message IDs bookmarked by a user within a workspace. */
  async getBookmarkedMessageIds(userId: number, workspaceId: number): Promise<number[]> {
    const visibleChannels = await this.getVisibleChannels(userId, workspaceId);
    if (visibleChannels.length === 0) return [];
    const channelIds = visibleChannels.map((c) => c.id);

    const bookmarks = await this.bookmarkRepository
      .createQueryBuilder('b')
      .innerJoin('b.message', 'm')
      .where('b.user_id = :uid', { uid: userId })
      .andWhere('m.channel_id IN (:...cids)', { cids: channelIds })
      .select('b.message_id', 'message_id')
      .getRawMany<{ message_id: number }>();

    return bookmarks.map((b) => Number(b.message_id));
  }

  /** Check if a specific message is bookmarked by a user. */
  async isBookmarked(userId: number, messageId: number): Promise<boolean> {
    const existing = await this.bookmarkRepository.findOne({
      where: { user_id: userId, message_id: messageId },
    });
    return !!existing;
  }

  // ── Scheduled / Forward Messages ──────────────────────────────────────────

  /**
   * Schedule a forward: stores the record and returns it.
   * If send_at is in the past or now, it will be picked up on the next poll cycle.
   */
  async scheduleForward(payload: {
    sender_id: number;
    channel_id: number;
    content: string;
    forwarded_content: string | null;
    forwarded_from: string | null;
    send_at: Date;
  }): Promise<ScheduledMessage> {
    const record = this.scheduledMessageRepository.create({
      sender_id: payload.sender_id,
      channel_id: payload.channel_id,
      content: payload.content,
      forwarded_content: payload.forwarded_content,
      forwarded_from: payload.forwarded_from,
      send_at: payload.send_at,
      delivered: false,
    });
    return this.scheduledMessageRepository.save(record);
  }

  /** Fetch all undelivered scheduled messages whose send_at has passed. */
  async getDueScheduledMessages(): Promise<ScheduledMessage[]> {
    return this.scheduledMessageRepository.find({
      where: { delivered: false, send_at: LessThanOrEqual(new Date()) },
      relations: { sender: true },
    });
  }

  /** Mark a scheduled message as delivered. */
  async markScheduledDelivered(id: number): Promise<void> {
    await this.scheduledMessageRepository.update(id, { delivered: true });
  }

  /**
   * Immediately forward a message to a channel.
   * Builds the combined content (forwarded block + optional note) and creates a message.
   */
  async forwardNow(payload: {
    sender_id: number;
    channel_id: number;
    content: string;
    forwarded_content: string | null;
    forwarded_from: string | null;
  }): Promise<Message> {
    const combined = buildForwardContent(
      payload.forwarded_content,
      payload.forwarded_from,
      payload.content,
    );
    return this.createMessage({
      sender_id: payload.sender_id,
      channel_id: payload.channel_id,
      parent_id: null,
      content: combined,
    });
  }
}

/** Build the combined message content for a forward. */
export function buildForwardContent(
  forwardedContent: string | null,
  forwardedFrom: string | null,
  note: string,
): string {
  const parts: string[] = [];
  if (forwardedContent) {
    const attribution = forwardedFrom ? `Forwarded from ${forwardedFrom}:\n` : 'Forwarded message:\n';
    parts.push(`${attribution}${forwardedContent}`);
  }
  if (note.trim()) parts.push(note.trim());
  return parts.join('\n\n');
}
