import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Req } from '@nestjs/common';
import type { Request } from 'express';
import { WorkspacesService } from './workspaces.service';
import { SocketStateService } from '../shared/socket-state.service';
import { mapMember } from './workspace-mappers';

@Controller('workspaces')
export class WorkspaceMembersController {
    constructor(private readonly workspacesService: WorkspacesService, private readonly socketState: SocketStateService) { }

    private async requireCreator(id: number, req: Request) {
        const requesterId = Number((req as any)?.user?.sub);
        const workspace = await this.workspacesService.findOne(id);
        if (!workspace) return { error: 'not_found' as const };
        if (Number(workspace.creator_id) !== requesterId) return { error: 'forbidden' as const };
        return { requesterId, workspace };
    }

    @Get(':id/members')
    async getMembers(@Param('id', ParseIntPipe) id: number) {
        const { members, suspensionMap, creatorId } = await this.workspacesService.getMembersWithStatus(id);
        return {
            ok: true, creatorId,
            members: members.map((m) => {
                const s = suspensionMap.get(m.id);
                return { id: m.id, name: m.name, email: m.email, display_name: m.display_name, avatar: m.avatar, status: m.status ?? 'online', title: (m as any).title ?? null, restriction_flags: s?.flags ?? 0, suspended_until: s?.expires_at ?? null };
            }),
        };
    }

    @Delete(':id/members/:userId')
    async removeMember(@Param('id', ParseIntPipe) id: number, @Param('userId', ParseIntPipe) userId: number, @Req() req: Request) {
        const check = await this.requireCreator(id, req);
        if ('error' in check) return { ok: false, error: check.error };
        await this.workspacesService.removeMember(id, userId);
        this.socketState.notifyUserRemoved(userId, id);
        return { ok: true };
    }

    @Patch(':id/members/:userId/restrictions')
    async setRestrictions(@Param('id', ParseIntPipe) id: number, @Param('userId', ParseIntPipe) userId: number, @Body('flags') flags: number, @Body('durationMs') durationMs: number | null, @Req() req: Request) {
        const check = await this.requireCreator(id, req);
        if ('error' in check) return { ok: false, error: check.error };
        const result = await this.workspacesService.setRestrictions(id, userId, flags ?? 0, durationMs ?? null);
        if (flags === 0) this.socketState.notifyUserUnblocked(userId, id);
        else this.socketState.notifyUserBlocked(userId, id, result.expires_at);
        return { ok: true, ...result };
    }

    @Patch(':id/members/:userId/block')
    async blockMember(@Param('id', ParseIntPipe) id: number, @Param('userId', ParseIntPipe) userId: number, @Body('durationMs') durationMs: number | null, @Req() req: Request) {
        const check = await this.requireCreator(id, req);
        if ('error' in check) return { ok: false, error: check.error };
        const result = await this.workspacesService.blockMember(id, userId, durationMs ?? null);
        this.socketState.notifyUserBlocked(userId, id, result.expires_at);
        return { ok: true, ...result };
    }

    @Patch(':id/members/:userId/unblock')
    async unblockMember(@Param('id', ParseIntPipe) id: number, @Param('userId', ParseIntPipe) userId: number, @Req() req: Request) {
        const check = await this.requireCreator(id, req);
        if ('error' in check) return { ok: false, error: check.error };
        const result = await this.workspacesService.unblockMember(id, userId);
        this.socketState.notifyUserUnblocked(userId, id);
        return { ok: true, ...result };
    }

    @Patch(':id/members/:userId/suspend')
    async suspendMember(@Param('id', ParseIntPipe) id: number, @Param('userId', ParseIntPipe) userId: number, @Req() req: Request) {
        const check = await this.requireCreator(id, req);
        if ('error' in check) return { ok: false, error: check.error };
        return { ok: true, ...await this.workspacesService.toggleSuspendMember(id, userId) };
    }
}
