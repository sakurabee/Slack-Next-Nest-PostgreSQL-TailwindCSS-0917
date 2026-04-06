import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CreateChannelDto } from '../dto/create-channel.dto';
import { Channel } from '../entities/channel.entity';
import { User } from '../../users/entities/user.entity';

@Injectable()
export class ChannelCrudService {
    constructor(
        @InjectRepository(Channel) private readonly channelsRepository: Repository<Channel>,
        @InjectRepository(User) private readonly usersRepository: Repository<User>,
    ) { }

    async createChannel(dto: CreateChannelDto, creatorIdFromToken: number) {
        const normalizedName = dto.name.trim();
        const isPrivate = dto.isPrivate ?? false;
        const creatorId = creatorIdFromToken || dto.creator_id;
        const workspaceId = dto.workspace_id;
        if (!workspaceId) throw new BadRequestException('workspace_id is required');
        const creator = await this.usersRepository.findOneBy({ id: creatorId });
        if (!creator) throw new NotFoundException('Creator not found');
        const existing = await this.channelsRepository.findOne({ where: { name: normalizedName, workspace_id: workspaceId }, select: { id: true } });
        if (existing) throw new ConflictException({ error: 'name_taken', message: 'Channel name is taken' });
        let members: User[] = [];
        if (!isPrivate) {
            members = [creator];
        } else {
            const memberIds = [...new Set([...(dto.members ?? []), creatorId])];
            members = memberIds.length ? await this.usersRepository.findBy({ id: In(memberIds) }) : [creator];
        }
        const channel = this.channelsRepository.create({ name: normalizedName, isPrivate, creator, workspace_id: workspaceId, members });
        return this.channelsRepository.save(channel);
    }

    async findChannelsForUser(userId: number, workspaceId: number) {
        const uid = Number(userId);
        const wsId = Number(workspaceId);
        if (!Number.isFinite(uid) || !Number.isFinite(wsId)) return [];
        const all = await this.channelsRepository.find({
            where: { workspace_id: wsId },
            relations: { members: true, creator: true },
            order: { created_at: 'ASC' },
        });
        return all
            .filter((c) => {
                if (c.isDM) return (c.members ?? []).some((m) => m.id === uid);
                return true;
            })
            .map((c) => {
                const inMembers = (c.members ?? []).some((m) => m.id === uid);
                const isCreator = c.creator?.id != null && Number(c.creator.id) === uid;
                return { ...c, isMember: !c.isPrivate || inMembers || isCreator };
            });
    }

    async deleteChannel(channelId: number, requesterId: number) {
        const channel = await this.channelsRepository.findOne({ where: { id: channelId }, relations: { creator: true } });
        if (!channel) throw new NotFoundException('Channel not found');
        if (channel.creator?.id !== requesterId) throw new BadRequestException('Only the channel creator can delete this channel');
        await this.channelsRepository.remove(channel);
        return { deleted: true, id: channelId };
    }

    async renameChannel(channelId: number, newName: string, requesterId: number) {
        const channel = await this.channelsRepository.findOne({ where: { id: channelId }, relations: { creator: true } });
        if (!channel) throw new NotFoundException('Channel not found');
        if (channel.creator?.id !== requesterId) throw new BadRequestException('Only the channel creator can rename this channel');
        const normalized = newName.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9_-]/g, '');
        if (!normalized) throw new BadRequestException('Invalid channel name');
        const existing = await this.channelsRepository.findOne({ where: { name: normalized, workspace_id: channel.workspace_id }, select: { id: true } });
        if (existing && existing.id !== channelId) throw new ConflictException({ error: 'name_taken', message: 'Channel name is taken' });
        channel.name = normalized;
        return this.channelsRepository.save(channel);
    }
}
