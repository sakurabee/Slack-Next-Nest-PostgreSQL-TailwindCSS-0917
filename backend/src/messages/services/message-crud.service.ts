import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { Message } from '../entities/message.entity';
import { MessageMapperService } from './message-mapper.service';

type CreateMessagePayload = {
    sender_id: number;
    channel_id: number;
    parent_id?: number | null;
    content: string;
};

@Injectable()
export class MessageCrudService {
    constructor(
        @InjectRepository(Message) private readonly messageRepository: Repository<Message>,
        private readonly mapper: MessageMapperService,
    ) { }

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
            relations: { sender: true, emoticons: { creator: true }, files: true },
            order: { created_at: 'ASC' },
        });
        return rows.map((m) => this.mapper.mapMessageForClient(m));
    }

    async updateMessage(payload: { id: number; content: string }) {
        const message = await this.messageRepository.findOne({ where: { id: payload.id } });
        if (!message) throw new NotFoundException('Message not found');
        message.content = payload.content;
        return this.messageRepository.save(message);
    }

    async findMessageById(id: number) {
        return this.messageRepository.findOne({ where: { id } });
    }

    async deleteMessage(payload: { id: number }) {
        const message = await this.messageRepository.findOne({ where: { id: payload.id } });
        if (!message) throw new NotFoundException('Message not found');
        await this.messageRepository.remove(message);
        return { deleted: true, id: payload.id, channel_id: message.channel_id };
    }

    async getChannelForMessage(messageId: number) {
        const message = await this.messageRepository.findOne({ where: { id: messageId } });
        if (!message) throw new NotFoundException('Message not found');
        return message.channel_id;
    }
}
