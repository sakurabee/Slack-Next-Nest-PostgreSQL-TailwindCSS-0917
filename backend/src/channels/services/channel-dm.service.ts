import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Channel } from '../entities/channel.entity';
import { User } from '../../users/entities/user.entity';

@Injectable()
export class ChannelDmService {
    constructor(
        @InjectRepository(Channel) private readonly channelsRepository: Repository<Channel>,
        @InjectRepository(User) private readonly usersRepository: Repository<User>,
    ) { }

    async createOrGetDirectMessage(userId: number, peerUserId: number, workspaceId: number) {
        const uid = Number(userId);
        const peer = Number(peerUserId);
        const wsId = Number(workspaceId);
        if (!Number.isFinite(uid) || !Number.isFinite(peer)) throw new BadRequestException('Invalid user id');
        if (!Number.isFinite(wsId)) throw new BadRequestException('workspace_id is required');
        if (uid === peer) throw new BadRequestException('Cannot start a DM with yourself');
        const self = await this.usersRepository.findOne({ where: { id: uid } });
        const peerUser = await this.usersRepository.findOne({ where: { id: peer } });
        if (!self || !peerUser) throw new NotFoundException('User not found');
        const dmCandidates = await this.channelsRepository.find({ where: { workspace_id: wsId, isDM: true }, relations: { members: true } });
        const existing = dmCandidates.find(
            (c) => (c.members ?? []).length === 2 && (c.members ?? []).every((m) => m.id === uid || m.id === peer),
        );
        if (existing) return existing;
        const lo = Math.min(uid, peer);
        const hi = Math.max(uid, peer);
        const channel = this.channelsRepository.create({ name: `dm-${lo}-${hi}`, isPrivate: true, isDM: true, creator: self, workspace_id: wsId, members: [self, peerUser] });
        return this.channelsRepository.save(channel);
    }
}
