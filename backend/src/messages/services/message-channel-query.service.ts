import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Channel } from '../../channels/entities/channel.entity';
import { User } from '../../users/entities/user.entity';

@Injectable()
export class MessageChannelQueryService {
    constructor(
        @InjectRepository(Channel) private readonly channelRepository: Repository<Channel>,
        @InjectRepository(User) private readonly userRepository: Repository<User>,
    ) { }

    async getVisibleChannels(userId: number, workspaceId: number) {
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

    async getChannelName(channelId: number): Promise<string> {
        const channel = await this.channelRepository.findOne({ where: { id: channelId } });
        return channel?.name ?? 'unknown channel';
    }

    async getSenderName(userId: number): Promise<string> {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        return user?.display_name ?? user?.name ?? 'Unknown';
    }

    async getWorkspaceCreatorId(channelId: number): Promise<number | null> {
        const channel = await this.channelRepository.findOne({ where: { id: channelId }, select: { workspace_id: true } });
        if (!channel?.workspace_id) return null;
        const general = await this.channelRepository.findOne({
            where: { workspace_id: channel.workspace_id, name: 'general' },
            relations: { creator: true },
        });
        return general?.creator?.id ?? null;
    }

    async getChannelMembers(channelId: number) {
        const channel = await this.channelRepository.findOne({ where: { id: channelId }, relations: { members: true } });
        return (channel?.members ?? []).map((u) => ({ id: u.id, name: u.name, display_name: u.display_name, avatar: u.avatar, status: u.status }));
    }

    async getChannelMemberIds(channelId: number) {
        const channel = await this.channelRepository.findOne({ where: { id: channelId }, relations: { members: true } });
        return (channel?.members ?? []).map((m) => m.id);
    }
}
