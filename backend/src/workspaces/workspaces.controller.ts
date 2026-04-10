import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Patch, Query, Req, UploadedFile, UseInterceptors } from '@nestjs/common';
import type { Request } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { WorkspacesService } from './workspaces.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { InviteMembersDto } from './dto/invite-members.dto';
import { SocketStateService } from '../shared/socket-state.service';
import { mapMember, mapWorkspace } from './workspace-mappers';
import { avatarStorage } from './workspace-upload-config';

@Controller('workspaces')
export class WorkspacesController {
    constructor(private readonly workspacesService: WorkspacesService, private readonly socketState: SocketStateService) { }

    @Post()
    async create(@Body() dto: CreateWorkspaceDto, @Req() req: Request) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        return { ok: true, workspace: mapWorkspace(await this.workspacesService.create(dto, userId)) };
    }

    @Get()
    async findByEmail(@Query('email') email: string) {
        if (!email) return { ok: true, workspaces: [] };
        return { ok: true, workspaces: (await this.workspacesService.findByEmail(email)).map(mapWorkspace) };
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        const workspace = await this.workspacesService.findOne(id);
        return workspace ? { ok: true, workspace: mapWorkspace(workspace) } : { ok: false, error: 'not_found' };
    }

    @Patch(':id/edit')
    @UseInterceptors(FileInterceptor('avatar', avatarStorage('ws-')))
    async editWorkspace(@Param('id', ParseIntPipe) id: number, @Body('name') name: string, @Req() req: Request, @UploadedFile() avatarFile?: any) {
        const requesterId = Number((req as any)?.user?.sub);
        const workspace = await this.workspacesService.findOne(id);
        if (!workspace) return { ok: false, error: 'not_found' };
        if (Number(workspace.creator_id) !== requesterId) return { ok: false, error: 'forbidden' };
        const avatarUrl = avatarFile?.filename ? `/image/avatar/${avatarFile.filename}` : undefined;
        const updated = await this.workspacesService.updateWorkspace(id, requesterId, name, avatarUrl);
        this.socketState.notifyWorkspaceUpdated(id, { name: updated.name, avatar: updated.avatar ?? null });
        return { ok: true, workspace: mapWorkspace(updated) };
    }

    @Delete(':id')
    async deleteWorkspace(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
        const requesterId = Number((req as any)?.user?.sub);
        const workspace = await this.workspacesService.findOne(id);
        if (!workspace) return { ok: false, error: 'not_found' };
        if (Number(workspace.creator_id) !== requesterId) return { ok: false, error: 'forbidden' };
        const memberIds = (workspace.members ?? []).map((m) => m.id);
        await this.workspacesService.deleteWorkspace(id);
        this.socketState.notifyWorkspaceDeleted(id, memberIds);
        return { ok: true };
    }

    @Patch(':id/profile')
    async updateProfile(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProfileDto, @Req() req: Request) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const workspace = await this.workspacesService.updateCreatorProfile(id, userId, dto.displayName ?? '', dto.avatar);
        return { ok: true, workspace: workspace ? mapWorkspace(workspace) : null };
    }

    @Patch(':id/avatar')
    @UseInterceptors(FileInterceptor('avatar', avatarStorage('avatar-')))
    async uploadAvatar(@Param('id', ParseIntPipe) id: number, @Req() req: Request, @UploadedFile() avatarFile?: any) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        if (!avatarFile?.filename) return { ok: false, error: 'no_file' };
        const avatarUrl = `/image/avatar/${avatarFile.filename}`;
        const workspace = await this.workspacesService.updateCreatorProfile(id, userId, '', avatarUrl);
        return { ok: true, avatarUrl, workspace: workspace ? mapWorkspace(workspace) : null };
    }

    @Post(':id/invite')
    async invite(@Param('id', ParseIntPipe) id: number, @Body() dto: InviteMembersDto, @Req() req: Request) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        return { ok: true, workspace: mapWorkspace(await this.workspacesService.inviteMembers(id, dto.emails ?? [])) };
    }

    @Get(':id/invites/check')
    async checkInvite(@Param('id', ParseIntPipe) id: number, @Query('email') email: string) {
        if (!email) return { ok: true, isDuplicate: false };
        return { ok: true, isDuplicate: await this.workspacesService.isEmailInvited(id, email) };
    }

    @Get(':id/members')
    async getMembers(@Param('id', ParseIntPipe) id: number) {
        const members = await this.workspacesService.getMembers(id);
        return { ok: true, members: members.map(mapMember) };
    }

    @Post(':id/members')
    async addMember(@Param('id', ParseIntPipe) id: number, @Body('userId') userId: number) {
        return { ok: true, workspace: mapWorkspace(await this.workspacesService.addMember(id, userId)) };
    }

    @Get(':id/channels')
    async getChannels(@Param('id', ParseIntPipe) id: number) {
        const channels = await this.workspacesService.getChannels(id);
        return { ok: true, channels: channels.map((c) => ({ id: c.id, name: c.name, is_private: c.isPrivate, isDM: c.isDM, workspace_id: c.workspace_id, creator_id: c.creator?.id, members: (c.members ?? []).map(mapMember), created_at: c.created_at })) };
    }
}
