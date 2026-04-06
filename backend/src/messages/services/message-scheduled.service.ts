import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThanOrEqual, Repository } from 'typeorm';
import { ScheduledMessage } from '../entities/scheduled-message.entity';

@Injectable()
export class MessageScheduledService {
    constructor(
        @InjectRepository(ScheduledMessage)
        private readonly scheduledMessageRepository: Repository<ScheduledMessage>,
    ) { }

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

    async getDueScheduledMessages(): Promise<ScheduledMessage[]> {
        return this.scheduledMessageRepository.find({
            where: { delivered: false, send_at: LessThanOrEqual(new Date()) },
            relations: { sender: true },
        });
    }

    async markScheduledDelivered(id: number): Promise<void> {
        await this.scheduledMessageRepository.update(id, { delivered: true });
    }
}
