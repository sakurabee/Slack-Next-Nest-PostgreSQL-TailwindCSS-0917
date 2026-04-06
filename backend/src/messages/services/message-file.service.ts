import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FileEntity } from '../entities/file.entity';

@Injectable()
export class MessageFileService {
    constructor(
        @InjectRepository(FileEntity)
        private readonly fileRepository: Repository<FileEntity>,
    ) { }

    async createFile(payload: {
        path: string;
        message_id: number;
        creator_id: number;
        original_name?: string;
        mimetype?: string;
    }) {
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
        return this.fileRepository.find({
            where: { message_id: messageId },
            order: { created_at: 'ASC' },
        });
    }

    async getWorkspaceFiles(channelIds: number[], channelMap: Map<number, any>) {
        if (channelIds.length === 0) return [];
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
                id: f.id, message_id: f.message_id, channel_id: f.message.channel_id,
                channel_name: ch?.name ?? '', is_dm: ch?.isDM ?? false,
                url: f.path, name: f.original_name ?? f.path.split('/').pop() ?? 'file',
                mime_type: f.mimetype ?? 'application/octet-stream',
                creator_name: f.creator?.display_name ?? f.creator?.name ?? 'Unknown',
                creator_avatar: f.creator?.avatar ?? null, created_at: f.created_at,
            };
        });
    }
}
