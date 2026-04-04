import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CreateChannelDto } from './dto/create-channel.dto';
import { Channel } from './entities/channel.entity';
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
    const workspaceId = dto.workspace_id;

    if (!workspaceId) {
      throw new BadRequestException('workspace_id is required');
    }

    const creator = await this.usersRepository.findOneBy({ id: creatorId });
    if (!creator) {
      throw new NotFoundException('Creator not found');
    }

    // Check name uniqueness within the workspace
    const existing = await this.channelsRepository.findOne({
      where: { name: normalizedName, workspace_id: workspaceId },
      select: { id: true },
    });
    if (existing) {
      throw new ConflictException({ error: 'name_taken', message: 'Channel name is taken' });
    }

    let members: User[] = [];
    if (!isPrivate) {
      // For public channels, add all workspace members
      // We'll add the creator at minimum; workspace members are managed separately
      members = [creator];
    } else {
      const memberIds = [...new Set([...(dto.members ?? []), creatorId])];
      members = memberIds.length
        ? await this.usersRepository.findBy({ id: In(memberIds) })
        : [creator];
    }

    const channel = this.channelsRepository.create({
      name: normalizedName,
      isPrivate,
      creator,
      workspace_id: workspaceId,
      members,
    });

    return this.channelsRepository.save(channel);
  }

  /**
   * Get channels for a user within a specific workspace.
   * - Public (non-DM): visible to all workspace members.
   * - Private (non-DM): visible to all workspace members in the sidebar,
   *   but `isMember` flag indicates whether the user can actually enter.
   * - DM: only visible to members.
   */
  async findChannelsForUser(userId: number, workspaceId: number) {
    const uid = Number(userId);
    const wsId = Number(workspaceId);
    if (!Number.isFinite(uid) || !Number.isFinite(wsId)) {
      return [];
    }

    const all = await this.channelsRepository.find({
      where: { workspace_id: wsId },
      relations: { members: true, creator: true },
      order: { created_at: 'ASC' },
    });

    return all
      .filter((c) => {
        // DMs are only visible to their members
        if (c.isDM) {
          return (c.members ?? []).some((m) => m.id === uid);
        }
        // All non-DM channels (public and private) are visible in the sidebar
        return true;
      })
      .map((c) => {
        const inMembers = (c.members ?? []).some((m) => m.id === uid);
        const isCreator = c.creator?.id != null && Number(c.creator.id) === uid;
        return { ...c, isMember: !c.isPrivate || inMembers || isCreator };
      });
  }

  async createOrGetDirectMessage(userId: number, peerUserId: number, workspaceId: number) {
    const uid = Number(userId);
    const peer = Number(peerUserId);
    const wsId = Number(workspaceId);

    if (!Number.isFinite(uid) || !Number.isFinite(peer)) {
      throw new BadRequestException('Invalid user id');
    }
    if (!Number.isFinite(wsId)) {
      throw new BadRequestException('workspace_id is required');
    }
    if (uid === peer) {
      throw new BadRequestException('Cannot start a DM with yourself');
    }

    const self = await this.usersRepository.findOne({ where: { id: uid } });
    const peerUser = await this.usersRepository.findOne({ where: { id: peer } });
    if (!self || !peerUser) {
      throw new NotFoundException('User not found');
    }

    // Look for existing DM within this workspace
    const dmCandidates = await this.channelsRepository.find({
      where: { workspace_id: wsId, isDM: true },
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
      workspace_id: wsId,
      members: [self, peerUser],
    });

    return this.channelsRepository.save(channel);
  }

  async deleteChannel(channelId: number, requesterId: number) {
    const channel = await this.channelsRepository.findOne({
      where: { id: channelId },
      relations: { creator: true },
    });
    if (!channel) throw new NotFoundException('Channel not found');
    if (channel.creator?.id !== requesterId) {
      throw new BadRequestException('Only the channel creator can delete this channel');
    }
    await this.channelsRepository.remove(channel);
    return { deleted: true, id: channelId };
  }

  async renameChannel(channelId: number, newName: string, requesterId: number) {
    const channel = await this.channelsRepository.findOne({
      where: { id: channelId },
      relations: { creator: true },
    });
    if (!channel) throw new NotFoundException('Channel not found');
    if (channel.creator?.id !== requesterId) {
      throw new BadRequestException('Only the channel creator can rename this channel');
    }
    const normalized = newName.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9_-]/g, '');
    if (!normalized) throw new BadRequestException('Invalid channel name');
    const existing = await this.channelsRepository.findOne({
      where: { name: normalized, workspace_id: channel.workspace_id },
      select: { id: true },
    });
    if (existing && existing.id !== channelId) {
      throw new ConflictException({ error: 'name_taken', message: 'Channel name is taken' });
    }
    channel.name = normalized;
    return this.channelsRepository.save(channel);
  }

  async addMember(channelId: number, targetUserId: number, requesterId: number) {
    const channel = await this.channelsRepository.findOne({
      where: { id: channelId },
      relations: { creator: true, members: true },
    });
    if (!channel) throw new NotFoundException('Channel not found');
    if (channel.creator?.id !== requesterId) {
      throw new BadRequestException('Only the channel creator can add members');
    }
    const user = await this.usersRepository.findOneBy({ id: targetUserId });
    if (!user) throw new NotFoundException('User not found');
    const alreadyMember = (channel.members ?? []).some((m) => m.id === targetUserId);
    if (alreadyMember) return channel;
    channel.members = [...(channel.members ?? []), user];
    return this.channelsRepository.save(channel);
  }

  async removeMember(channelId: number, targetUserId: number, requesterId: number) {
    const channel = await this.channelsRepository.findOne({
      where: { id: channelId },
      relations: { creator: true, members: true },
    });
    if (!channel) throw new NotFoundException('Channel not found');
    if (channel.creator?.id !== requesterId) {
      throw new BadRequestException('Only the channel creator can remove members');
    }
    if (channel.creator?.id === targetUserId) {
      throw new BadRequestException('Cannot remove the channel creator');
    }
    channel.members = (channel.members ?? []).filter((m) => m.id !== targetUserId);
    return this.channelsRepository.save(channel);
  }

  async getChannelMembers(channelId: number) {
    const channel = await this.channelsRepository.findOne({
      where: { id: channelId },
      relations: { members: true, creator: true },
    });
    if (!channel) throw new NotFoundException('Channel not found');
    return {
      members: (channel.members ?? []).map((u) => ({
        id: u.id,
        name: u.name,
        display_name: u.display_name,
        avatar: u.avatar,
        status: u.status,
        email: u.email,
      })),
      creator_id: channel.creator?.id ?? null,
    };
  }
}
