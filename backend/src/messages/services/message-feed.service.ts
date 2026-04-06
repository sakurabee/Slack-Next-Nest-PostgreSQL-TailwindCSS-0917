import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, In, ILike, Repository } from 'typeorm';
import { Message } from '../entities/message.entity';

@Injectable()
export class MessageFeedService {
    constructor(
        @InjectRepository(Message)
        private readonly messageRepository: Repository<Message>,
    ) { }

    async getSentMessages(userId: number, channelIds: number[], channelMap: Map<number, any>) {
        if (channelIds.length === 0) return [];
        const rows = await this.messageRepository.find({
            where: { sender_id: userId, channel_id: In(channelIds), parent_id: IsNull() },
            relations: { sender: true },
            order: { created_at: 'DESC' },
        });
        return rows.map((m) => {
            const ch = channelMap.get(m.channel_id);
            return {
                id: m.id, channel_id: m.channel_id, channel_name: ch?.name ?? '', is_dm: ch?.isDM ?? false,
                content: m.content, sender_id: m.sender_id,
                sender_name: m.sender?.display_name ?? m.sender?.name ?? 'Unknown',
                sender_avatar: m.sender?.avatar ?? null, created_at: m.created_at,
            };
        });
    }

    async getActivityFeed(channelIds: number[], channelMap: Map<number, any>) {
        if (channelIds.length === 0) return [];
        const rows = await this.messageRepository
            .createQueryBuilder('m')
            .innerJoin(
                (qb: any) => qb.select('sub.channel_id', 'cid').addSelect('MAX(sub.id)', 'max_id')
                    .from(Message, 'sub').where('sub.channel_id IN (:...ids)', { ids: channelIds })
                    .andWhere('sub.parent_id IS NULL').groupBy('sub.channel_id'),
                'latest', 'latest.cid = m.channel_id AND latest.max_id = m.id',
            )
            .leftJoinAndSelect('m.sender', 'sender')
            .leftJoinAndSelect('m.emoticons', 'emoticons')
            .orderBy('m.created_at', 'DESC')
            .getMany();
        return rows.map((m) => {
            const ch = channelMap.get(m.channel_id);
            return {
                id: m.id, channel_id: m.channel_id, channel_name: ch?.name ?? '', is_dm: ch?.isDM ?? false,
                sender_id: m.sender_id, sender_name: m.sender?.display_name ?? m.sender?.name ?? 'Unknown',
                sender_avatar: m.sender?.avatar ?? null, content: m.content, created_at: m.created_at,
                emoticon_count: (m.emoticons ?? []).length,
            };
        });
    }

    async searchMessages(channelIds: number[], channelMap: Map<number, any>, query: string) {
        if (channelIds.length === 0) return [];
        const rows = await this.messageRepository.find({
            where: channelIds.map((id) => ({ channel_id: id, content: ILike(`%${query}%`) })),
            relations: { sender: true },
            order: { created_at: 'DESC' },
            take: 50,
        });
        return rows.map((m) => {
            const ch = channelMap.get(m.channel_id);
            return {
                id: m.id, message_id: m.id, channel_id: m.channel_id, channel_name: ch?.name ?? '',
                is_dm: ch?.isDM ?? false, content: m.content, sender_id: m.sender_id,
                sender_name: m.sender?.display_name ?? m.sender?.name ?? 'Unknown',
                sender_avatar: m.sender?.avatar ?? null, created_at: m.created_at,
            };
        });
    }
}
