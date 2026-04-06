import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mention, MentionType } from '../entities/mention.entity';
import { Channel } from '../../channels/entities/channel.entity';
import { User } from '../../users/entities/user.entity';

@Injectable()
export class MessageMentionService {
    constructor(
        @InjectRepository(Mention) private readonly mentionRepository: Repository<Mention>,
        @InjectRepository(Channel) private readonly channelRepository: Repository<Channel>,
        @InjectRepository(User) private readonly userRepository: Repository<User>,
    ) { }

    async getUnreadMentions(userId: number) {
        return this.mentionRepository.find({ where: { mentioned_user_id: userId, is_read: false }, relations: { message: true }, order: { created_at: 'DESC' } });
    }

    async markMentionsRead(userId: number, messageId?: number) {
        const where: any = { mentioned_user_id: userId, is_read: false };
        if (messageId) where.message_id = messageId;
        await this.mentionRepository.update(where, { is_read: true });
    }

    async processMentions(messageId: number, channelId: number, content: string): Promise<{ type: MentionType; userIds: number[]; notifyType?: string }[]> {
        const results: { type: MentionType; userIds: number[]; notifyType?: string }[] = [];
        const channel = await this.channelRepository.findOne({ where: { id: channelId }, relations: { members: true } });
        if (/@everyone\b/.test(content)) results.push(...await this.handleEveryoneMention(messageId, channel?.workspace_id));
        if (/@channel\b/.test(content)) results.push(...await this.handleChannelMention(messageId, channelId));
        if (/@here\b/.test(content)) results.push(...await this.handleHereMention(messageId, channel));
        results.push(...await this.handleUserMentions(messageId, content, channel));
        return results;
    }

    private saveMentions(messageId: number, ids: number[], type: MentionType) {
        return this.mentionRepository.save(ids.map((uid) => this.mentionRepository.create({ message_id: messageId, mentioned_user_id: uid, type })));
    }

    private async handleEveryoneMention(messageId: number, workspaceId?: number) {
        let ids: number[] = [];
        if (workspaceId) {
            const wsChannels = await this.channelRepository.find({ where: { workspace_id: workspaceId, name: 'general' }, relations: { members: true } });
            ids = (wsChannels[0]?.members ?? []).map((u) => u.id);
        }
        if (ids.length === 0) ids = (await this.userRepository.find()).map((u) => u.id);
        await this.saveMentions(messageId, ids, 'everyone');
        return [{ type: 'everyone' as MentionType, userIds: ids, notifyType: 'everyone' }];
    }

    private async handleChannelMention(messageId: number, channelId: number) {
        const channel = await this.channelRepository.findOne({ where: { id: channelId }, relations: { members: true } });
        const members = (channel?.members ?? []).map((m) => m.id);
        await this.saveMentions(messageId, members, 'channel');
        return [{ type: 'channel' as MentionType, userIds: members, notifyType: 'channel' }];
    }

    private async handleHereMention(messageId: number, channel: Channel | null) {
        const onlineIds = (channel?.members ?? []).filter((u) => u.status === 'online' || u.status === 'away').map((u) => u.id);
        if (onlineIds.length === 0) return [];
        await this.saveMentions(messageId, onlineIds, 'channel');
        return [{ type: 'channel' as MentionType, userIds: onlineIds, notifyType: 'here' }];
    }

    private async handleUserMentions(messageId: number, content: string, channel: Channel | null) {
        const names = new Set<string>();
        let m: RegExpExecArray | null;
        const regex = /@([\w.-]+)/g;
        while ((m = regex.exec(content)) !== null) {
            const tag = m[1].toLowerCase();
            if (!['channel', 'everyone', 'here'].includes(tag)) names.add(tag);
        }
        if (names.size === 0) return [];
        const matched: number[] = [];
        for (const member of channel?.members ?? []) {
            const dn = (member.display_name ?? member.name ?? '').toLowerCase();
            if (names.has(dn) || names.has(dn.replace(/\s+/g, '')) || names.has(dn.replace(/\s+/g, '.')) || names.has(dn.replace(/\s+/g, '-')) || names.has(dn.split(/\s+/)[0])) {
                matched.push(member.id);
                await this.mentionRepository.save(this.mentionRepository.create({ message_id: messageId, mentioned_user_id: member.id, type: 'user' }));
            }
        }
        return matched.length === 0 ? [] : [{ type: 'user' as MentionType, userIds: matched, notifyType: 'user' }];
    }
}
