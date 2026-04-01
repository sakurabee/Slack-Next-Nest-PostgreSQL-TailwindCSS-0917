import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CreateChannelDto } from './dto/create-channel.dto';
import { Channel, DEFAULT_CHANNEL_SCOPE_ID } from './entities/channel.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class ChannelsService {
  constructor(
    @InjectRepository(Channel)
    private readonly channelsRepository: Repository<Channel>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) { }

  async createChannel(dto: CreateChannelDto, creatorIdFromToken: number) {
    const normalizedName = dto.name.trim();
    const isPrivate = dto.isPrivate ?? false;
    const creatorId = creatorIdFromToken || dto.creator_id;

    const creator = await this.usersRepository.findOneBy({ id: creatorId });
    if (!creator) {
      throw new NotFoundException('Creator not found');
    }

    const existing = await this.channelsRepository.findOne({
      where: { name: normalizedName, workspace_id: DEFAULT_CHANNEL_SCOPE_ID },
      select: { id: true },
    });
    if (existing) {
      throw new ConflictException({ error: 'name_taken', message: 'Channel name is taken' });
    }

    let members: User[] = [];
    if (!isPrivate) {
      members = await this.usersRepository
        .createQueryBuilder('u')
        .select(['u.id', 'u.name', 'u.email', 'u.display_name', 'u.avatar', 'u.status'])
        .orderBy('u.id', 'ASC')
        .getMany();
    } else {
      const memberIds = [...new Set([...(dto.members ?? []), creatorId])];
      members = memberIds.length
        ? await this.usersRepository.findBy({ id: In(memberIds) })
        : [];
    }

    const channel = this.channelsRepository.create({
      name: normalizedName,
      isPrivate,
      creator,
      workspace_id: DEFAULT_CHANNEL_SCOPE_ID,
      members,
    });

    return this.channelsRepository.save(channel);
  }

  /**
   * Single-tenant channel list.
   * - Public (non-DM): visible to any signed-in user.
   * - Private (non-DM): members or creator.
   * - DM: must be a member.
   */
  async findChannelsForUser(userId: number) {
    const uid = Number(userId);
    if (!Number.isFinite(uid)) {
      return [];
    }

    const all = await this.channelsRepository.find({
      relations: { members: true, creator: true },
      order: { created_at: 'ASC' },
    });

    return all.filter((c) => {
      if (c.isDM) {
        return (c.members ?? []).some((m) => m.id === uid);
      }
      if (c.isPrivate) {
        const inMembers = (c.members ?? []).some((m) => m.id === uid);
        const creatorId = c.creator?.id;
        const isCreator = creatorId != null && Number(creatorId) === uid;
        return inMembers || isCreator;
      }
      return true;
    });
  }

  async createOrGetDirectMessage(userId: number, peerUserId: number) {
    const uid = Number(userId);
    const peer = Number(peerUserId);
    if (!Number.isFinite(uid) || !Number.isFinite(peer)) {
      throw new BadRequestException('Invalid user id');
    }
    if (uid === peer) {
      throw new BadRequestException('Cannot start a DM with yourself');
    }

    const self = await this.usersRepository.findOne({ where: { id: uid } });
    const peerUser = await this.usersRepository.findOne({ where: { id: peer } });
    if (!self || !peerUser) {
      throw new NotFoundException('User not found');
    }

    const dmCandidates = await this.channelsRepository.find({
      where: { workspace_id: DEFAULT_CHANNEL_SCOPE_ID, isDM: true },
      relations: { members: true },
    });

    const existing = dmCandidates.find(
      (c) =>
        (c.members ?? []).length === 2 &&
        (c.members ?? []).every((m) => m.id === uid || m.id === peer),
    );
    if (existing) {
      return existing;
    }

    const lo = Math.min(uid, peer);
    const hi = Math.max(uid, peer);
    const name = `dm-${lo}-${hi}`;

    const channel = this.channelsRepository.create({
      name,
      isPrivate: true,
      isDM: true,
      creator: self,
      workspace_id: DEFAULT_CHANNEL_SCOPE_ID,
      members: [self, peerUser],
    });

    return this.channelsRepository.save(channel);
  }

  async deleteChannel(channelId: number) {
    const channel = await this.channelsRepository.findOne({ where: { id: channelId } });
    if (!channel) {
      throw new NotFoundException('Channel not found');
    }
    await this.channelsRepository.remove(channel);
    return { deleted: true, id: channelId };
  }
}
