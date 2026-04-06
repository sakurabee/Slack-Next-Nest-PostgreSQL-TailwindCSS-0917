import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Channel } from '../entities/channel.entity';
import { User } from '../../users/entities/user.entity';

@Injectable()
export class ChannelMemberService {
    constructor(
        @InjectRepository(Channel) private readonly channelsRepository: Repository<Channel>,
        @InjectRepository(User) private readonly usersRepository: Repository<User>,
    ) { }

    async addMember(channelId: number, targetUserId: number, requesterId: number) {
        const channel = await this.channelsRepository.findOne({ where: { id: channelId }, relations: { creator: true, members: true } });
        if (!channel) throw new NotFoundException('Channel not found');
        if (channel.creator?.id !== requesterId) throw new BadRequestException('Only the channel creator can add members');
        const user = await this.usersRepository.findOneBy({ id: targetUserId });
        if (!user) throw new NotFoundException('User not found');
        if ((channel.members ?? []).some((m) => m.id === targetUserId)) return channel;
        channel.members = [...(channel.members ?? []), user];
        return this.channelsRepository.save(channel);
    }

    async removeMember(channelId: number, targetUserId: number, requesterId: number) {
        const channel = await this.channelsRepository.findOne({ where: { id: channelId }, relations: { creator: true, members: true } });
        if (!channel) throw new NotFoundException('Channel not found');
        if (channel.creator?.id !== requesterId) throw new BadRequestException('Only the channel creator can remove members');
        if (channel.creator?.id === targetUserId) throw new BadRequestException('Cannot remove the channel creator');
        channel.members = (channel.members ?? []).filter((m) => m.id !== targetUserId);
        return this.channelsRepository.save(channel);
    }

    async getChannelMembers(channelId: number) {
        const channel = await this.channelsRepository.findOne({ where: { id: channelId }, relations: { members: true, creator: true } });
        if (!channel) throw new NotFoundException('Channel not found');
        return {
            members: (channel.members ?? []).map((u) => ({ id: u.id, name: u.name, display_name: u.display_name, avatar: u.avatar, status: u.status, email: u.email })),
            creator_id: channel.creator?.id ?? null,
        };
    }
}
