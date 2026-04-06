import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, In, Repository } from 'typeorm';
import { Message } from '../entities/message.entity';
import { Channel } from '../../channels/entities/channel.entity';
import { MessageMapperService } from './message-mapper.service';

@Injectable()
export class MessageThreadService {
    constructor(
        @InjectRepository(Message)
        private readonly messageRepository: Repository<Message>,
        @InjectRepository(Channel)
        private readonly channelRepository: Repository<Channel>,
        private readonly mapper: MessageMapperService,
    ) { }

    async getThreadPreview(parentId: number) {
        const replies = await this.messageRepository.find({
            where: { parent_id: parentId },
            relations: { sender: true },
            order: { created_at: 'ASC' },
        });
        const replyCount = replies.length;
        const latestReply = replies[replies.length - 1] ?? null;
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
            relations: { sender: true, emoticons: { creator: true }, files: true },
            order: { created_at: 'ASC' },
        });
        return rows.map((m) => this.mapper.mapMessageForClient(m));
    }

    async getThreadedMessages(userId: number, workspaceId: number, visibleChannelIds: number[], channelMap: Map<number, any>) {
        if (visibleChannelIds.length === 0) return [];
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
            where: { id: In(parentIdsWithReplies), channel_id: In(visibleChannelIds), parent_id: IsNull() },
            relations: { sender: true },
            order: { created_at: 'DESC' },
        });
        if (parents.length === 0) return [];
        const parentIds = parents.map((p) => p.id);
        const latestReplies = await this.messageRepository
            .createQueryBuilder('r')
            .innerJoin(
                (qb: any) => qb.select('sub.parent_id', 'pid').addSelect('MAX(sub.id)', 'max_id')
                    .from(Message, 'sub').where('sub.parent_id IN (:...pids)', { pids: parentIds }).groupBy('sub.parent_id'),
                'lr', 'lr.pid = r.parent_id AND lr.max_id = r.id',
            )
            .leftJoinAndSelect('r.sender', 'sender')
            .getMany();
        const replyCounts = await this.messageRepository
            .createQueryBuilder('r')
            .select('r.parent_id', 'parent_id').addSelect('COUNT(r.id)', 'count')
            .where('r.parent_id IN (:...pids)', { pids: parentIds }).groupBy('r.parent_id')
            .getRawMany<{ parent_id: number; count: string }>();
        const replyCountMap = new Map(replyCounts.map((rc) => [Number(rc.parent_id), Number(rc.count)]));
        const latestReplyMap = new Map(latestReplies.map((r) => [r.parent_id, r]));
        return parents.map((p) => {
            const ch = channelMap.get(p.channel_id);
            const latestReply = latestReplyMap.get(p.id);
            return {
                id: p.id, channel_id: p.channel_id, channel_name: ch?.name ?? '', is_dm: ch?.isDM ?? false,
                content: p.content, sender_id: p.sender_id,
                sender_name: p.sender?.display_name ?? p.sender?.name ?? 'Unknown',
                sender_avatar: p.sender?.avatar ?? null, created_at: p.created_at,
                reply_count: replyCountMap.get(p.id) ?? 0,
                latest_reply: latestReply ? {
                    id: latestReply.id, content: latestReply.content,
                    sender_name: latestReply.sender?.display_name ?? latestReply.sender?.name ?? 'Unknown',
                    sender_avatar: latestReply.sender?.avatar ?? null, created_at: latestReply.created_at,
                } : null,
            };
        });
    }
}
