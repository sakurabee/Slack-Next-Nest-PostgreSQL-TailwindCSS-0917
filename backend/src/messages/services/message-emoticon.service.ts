import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Emoticon } from '../entities/emoticon.entity';

@Injectable()
export class MessageEmoticonService {
    constructor(
        @InjectRepository(Emoticon)
        private readonly emoticonRepository: Repository<Emoticon>,
    ) { }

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
}
