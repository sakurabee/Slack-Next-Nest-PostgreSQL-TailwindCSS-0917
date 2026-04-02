import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, In, Repository } from 'typeorm';
import { Message } from './entities/message.entity';
import { Emoticon } from './entities/emoticon.entity';
import { FileEntity } from './entities/file.entity';
import { Mention, MentionType } from './entities/mention.entity';
import { Channel } from '../channels/entities/channel.entity';
import { User } from '../users/entities/user.entity';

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
    @InjectRepository(Channel)
    private readonly channelRepository: Repository<Channel>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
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

  async createEmoticon(payload: { code: number; message_id: number; creator_id: number }) {
    const emoticon = this.emoticonRepository.create(payload);
    return this.emoticonRepository.save(emoticon);
  }

  /** One reaction per (message, code, user): remove if exists, otherwise insert. */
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

  /** Parse @mentions from content and persist Mention rows. Returns notification targets. */
  async processMentions(
    messageId: number,
    channelId: number,
    content: string,
  ): Promise<{ type: MentionType; userIds: number[] }[]> {
    const results: { type: MentionType; userIds: number[] }[] = [];

    // @everyone — notify all users in the same workspace as the channel
    if (/@everyone\b/.test(content)) {
      const allUsers = await this.userRepository.find();
      const ids = allUsers.map((u) => u.id);
      await this.mentionRepository.save(
        ids.map((uid) => this.mentionRepository.create({ message_id: messageId, mentioned_user_id: uid, type: 'everyone' })),
      );
      results.push({ type: 'everyone', userIds: ids });
    }

    // @channel
    if (/@channel\b/.test(content)) {
      const members = await this.getChannelMemberIds(channelId);
      await this.mentionRepository.save(
        members.map((uid) => this.mentionRepository.create({ message_id: messageId, mentioned_user_id: uid, type: 'channel' })),
      );
      results.push({ type: 'channel', userIds: members });
    }

    // @username / @display_name — match @word (not @channel or @everyone)
    const userMentionRegex = /@([\w.-]+)/g;
    const names = new Set<string>();
    let m: RegExpExecArray | null;
    while ((m = userMentionRegex.exec(content)) !== null) {
      const tag = m[1].toLowerCase();
      if (tag === 'channel' || tag === 'everyone') continue;
      names.add(tag);
    }

    if (names.size > 0) {
      const members = await this.channelRepository.findOne({
        where: { id: channelId },
        relations: { members: true },
      });
      const channelMembers = members?.members ?? [];
      const matched: number[] = [];
      for (const member of channelMembers) {
        const memberName = (member.display_name ?? member.name ?? '').toLowerCase().replace(/\s+/g, '');
        const memberNameRaw = (member.display_name ?? member.name ?? '').toLowerCase();
        if (names.has(memberName) || names.has(memberNameRaw)) {
          matched.push(member.id);
          await this.mentionRepository.save(
            this.mentionRepository.create({ message_id: messageId, mentioned_user_id: member.id, type: 'user' }),
          );
        }
      }
      if (matched.length > 0) results.push({ type: 'user', userIds: matched });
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

  /**
   * Returns all top-level messages that have at least one thread reply,
   * across all channels visible to the requesting user, newest-first.
   */
  async getThreadedMessages(userId: number) {
    // 1. Resolve visible channels
    const allChannels = await this.channelRepository.find({
      relations: { members: true, creator: true },
    });
    const visibleChannels = allChannels.filter((c) => {
      if (c.isDM) return (c.members ?? []).some((m) => m.id === userId);
      if (c.isPrivate) {
        return (c.members ?? []).some((m) => m.id === userId) ||
          (c.creator?.id != null && Number(c.creator.id) === userId);
      }
      return true;
    });
    if (visibleChannels.length === 0) return [];

    const channelIds = visibleChannels.map((c) => c.id);
    const channelMap = new Map(visibleChannels.map((c) => [c.id, c]));

    // 2. Find IDs of parent messages that have at least one reply
    //    Use a simple subquery: SELECT DISTINCT parent_id FROM messages WHERE parent_id IS NOT NULL
    const replyRows = await this.messageRepository
      .createQueryBuilder('r')
      .select('DISTINCT r.parent_id', 'parent_id')
      .where('r.parent_id IS NOT NULL')
      .getRawMany<{ parent_id: number }>();

    const parentIdsWithReplies = replyRows
      .map((row) => Number(row.parent_id))
      .filter((id) => !Number.isNaN(id) && id > 0);

    if (parentIdsWithReplies.length === 0) return [];

    // 3. Fetch those parent messages that belong to visible channels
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

    // 4. Fetch the latest reply for each parent
    const latestReplies = await this.messageRepository
      .createQueryBuilder('r')
      .innerJoin(
        (qb) =>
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

    // 5. Count replies per parent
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

  /**
   * All messages sent by the requesting user across all channels/DMs,
   * newest-first. Used for the "Sent" tab in Drafts & sent.
   */
  async getSentMessages(userId: number) {
    // Resolve visible channels (same rules as everywhere)
    const allChannels = await this.channelRepository.find({
      relations: { members: true, creator: true },
    });
    const visibleChannels = allChannels.filter((c) => {
      if (c.isDM) return (c.members ?? []).some((m) => m.id === userId);
      if (c.isPrivate) {
        return (c.members ?? []).some((m) => m.id === userId) ||
          (c.creator?.id != null && Number(c.creator.id) === userId);
      }
      return true;
    });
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

  /**
   * Activity feed: the most recent top-level message from every channel
   * visible to the requesting user (public channels + private/DM where member),
   * sorted newest-first.
   */
  async getActivityFeed(userId: number) {
    // 1. Fetch all channels with members & creator — same as findChannelsForUser
    const allChannels = await this.channelRepository.find({
      relations: { members: true, creator: true },
      order: { created_at: 'ASC' },
    });

    // 2. Apply the same visibility filter as findChannelsForUser
    const visibleChannels = allChannels.filter((c) => {
      if (c.isDM) {
        return (c.members ?? []).some((m) => m.id === userId);
      }
      if (c.isPrivate) {
        const inMembers = (c.members ?? []).some((m) => m.id === userId);
        const isCreator = c.creator?.id != null && Number(c.creator.id) === userId;
        return inMembers || isCreator;
      }
      // Public channel — visible to everyone
      return true;
    });

    if (visibleChannels.length === 0) return [];

    const channelIds = visibleChannels.map((c) => c.id);
    const channelMap = new Map(visibleChannels.map((c) => [c.id, c]));

    // 3. For each visible channel, get the single most recent top-level message
    const rows = await this.messageRepository
      .createQueryBuilder('m')
      .innerJoin(
        (qb) =>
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
}
