import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import type { Request } from 'express';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { CreateChannelDto } from './dto/create-channel.dto';
import { CreateDmDto } from './dto/create-dm.dto';
import { RenameChannelDto } from './dto/rename-channel.dto';
import { AddMemberDto } from './dto/add-member.dto';
import { ChannelsService } from './channels.service';
import { WorkspaceMemberSuspension, RestrictionFlag, isActionBlocked } from '../workspaces/entities/workspace-member-suspension.entity';
import { SocketStateService } from '../shared/socket-state.service';

function mapMember(m: User) {
  return {
    id: m.id,
    name: m.name,
    email: m.email,
    display_name: m.display_name,
    avatar: m.avatar,
    status: m.status,
  };
}

@Controller('channel')
export class ChannelsController {
  constructor(
    private readonly channelsService: ChannelsService,
    @InjectRepository(WorkspaceMemberSuspension)
    private readonly suspensionsRepo: Repository<WorkspaceMemberSuspension>,
    private readonly socketStateService: SocketStateService,
  ) { }

  private async isActionBlocked(userId: number, workspaceId: number, flag: RestrictionFlag): Promise<boolean> {
    const suspension = await this.suspensionsRepo.findOne({
      where: { workspace_id: workspaceId, user_id: userId },
    });
    if (!suspension) return false;
    if (suspension.expires_at !== null && suspension.expires_at <= new Date()) {
      await this.suspensionsRepo.remove(suspension);
      return false;
    }
    return isActionBlocked(suspension.flags, flag);
  }

  @Post()
  async create(@Body() dto: CreateChannelDto, @Req() req: Request) {
    const userId = Number((req as any)?.user?.sub);
    if (!Number.isFinite(userId)) {
      return { ok: false, error: 'not_authed' };
    }

    if (dto.workspace_id && await this.isActionBlocked(userId, dto.workspace_id, RestrictionFlag.CHANNEL_CREATE)) {
      return { ok: false, error: 'blocked', message: 'You are restricted from creating channels in this workspace.' };
    }

    const channel = await this.channelsService.createChannel(dto, userId);

    return {
      ok: true,
      channel: {
        id: channel.id,
        name: channel.name,
        is_private: channel.isPrivate,
        isDM: channel.isDM,
        workspace_id: channel.workspace_id,
        creator_id: channel.creator?.id,
        members: (channel.members ?? []).map((m) => m.id),
        created_at: channel.created_at,
      },
    };
  }

  @Post('dm')
  async createDm(@Body() dto: CreateDmDto, @Req() req: Request) {
    const userId = Number((req as any)?.user?.sub);
    if (!Number.isFinite(userId)) {
      return { ok: false, error: 'not_authed' };
    }

    if (await this.isActionBlocked(userId, dto.workspace_id, RestrictionFlag.DM)) {
      return { ok: false, error: 'blocked', message: 'You are restricted from sending DMs in this workspace.' };
    }

    const channel = await this.channelsService.createOrGetDirectMessage(
      userId,
      dto.peer_user_id,
      dto.workspace_id,
    );

    return {
      ok: true,
      channel: {
        id: channel.id,
        name: channel.name,
        is_private: channel.isPrivate,
        creator_id: channel.creator?.id,
        isDM: channel.isDM,
        workspace_id: channel.workspace_id,
        members: (channel.members ?? []).map(mapMember),
        created_at: channel.created_at,
        updated_at: channel.updated_at,
      },
    };
  }

  /**
   * GET /channel?workspace_id=X — channels for the current user within a workspace.
   */
  @Get()
  async findAll(@Req() req: Request, @Query('workspace_id') workspaceIdStr?: string) {
    const userId = Number((req as any)?.user?.sub);
    if (!Number.isFinite(userId)) {
      return { ok: false, error: 'not_authed' };
    }

    const workspaceId = Number(workspaceIdStr);
    if (!Number.isFinite(workspaceId) || workspaceId <= 0) {
      return { ok: false, error: 'workspace_id_required' };
    }

    const channels = await this.channelsService.findChannelsForUser(userId, workspaceId);

    return {
      ok: true,
      channels: channels.map((channel) => ({
        id: channel.id,
        name: channel.name,
        is_private: channel.isPrivate,
        is_member: (channel as any).isMember ?? true,
        creator_id: channel.creator?.id,
        creator_name: channel.creator?.display_name ?? channel.creator?.name ?? null,
        isDM: channel.isDM,
        workspace_id: channel.workspace_id,
        members: (channel.members ?? []).map(mapMember),
        created_at: channel.created_at,
        updated_at: channel.updated_at,
      })),
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    const userId = Number((req as any)?.user?.sub);
    if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
    const result = await this.channelsService.deleteChannel(id, userId);
    return { ok: true, ...result };
  }

  @Post(':id/rename')
  async rename(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: RenameChannelDto,
    @Req() req: Request,
  ) {
    const userId = Number((req as any)?.user?.sub);
    if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
    const channel = await this.channelsService.renameChannel(id, body.name, userId);
    return { ok: true, channel: { id: channel.id, name: channel.name } };
  }

  @Get(':id/members')
  async getMembers(@Param('id', ParseIntPipe) id: number) {
    const result = await this.channelsService.getChannelMembers(id);
    return { ok: true, ...result };
  }

  @Post(':id/members')
  async addMember(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: AddMemberDto,
    @Req() req: Request,
  ) {
    const userId = Number((req as any)?.user?.sub);
    if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
    const channel = await this.channelsService.addMember(id, body.user_id, userId);
    // Notify all users currently in the channel room
    const newMember = (channel.members ?? []).find((m) => m.id === body.user_id);
    if (newMember) {
      const displayName = (newMember as any).display_name ?? newMember.name ?? `User ${newMember.id}`;
      this.socketStateService.notifyMemberJoined(id, channel.name, newMember.id, displayName);
    }
    return {
      ok: true,
      members: (channel.members ?? []).map(mapMember),
    };
  }

  @Delete(':id/members/:userId')
  async removeMember(
    @Param('id', ParseIntPipe) id: number,
    @Param('userId', ParseIntPipe) targetUserId: number,
    @Req() req: Request,
  ) {
    const userId = Number((req as any)?.user?.sub);
    if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
    const channel = await this.channelsService.removeMember(id, targetUserId, userId);
    return {
      ok: true,
      members: (channel.members ?? []).map(mapMember),
    };
  }
}
