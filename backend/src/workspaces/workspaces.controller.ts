import {
    Body,
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Query,
    Req,
} from '@nestjs/common';
import type { Request } from 'express';
import { WorkspacesService } from './workspaces.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';

function mapMember(m: any) {
    return {
        id: m.id,
        name: m.name,
        display_name: m.display_name,
        avatar: m.avatar,
        status: m.status,
    };
}

function mapWorkspace(w: any) {
    return {
        id: w.id,
        name: w.name,
        avatar: w.avatar,
        memberCount: (w.members ?? []).length,
        members: (w.members ?? []).map(mapMember),
        created_at: w.created_at,
    };
}

@Controller('workspaces')
export class WorkspacesController {
    constructor(private readonly workspacesService: WorkspacesService) { }

    @Post()
    async create(@Body() dto: CreateWorkspaceDto, @Req() req: Request) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) {
            return { ok: false, error: 'not_authed' };
        }
        const workspace = await this.workspacesService.create(dto, userId);
        return { ok: true, workspace: mapWorkspace(workspace) };
    }

    /** GET /workspaces?email=foo@bar.com — public, used on the welcome page */
    @Get()
    async findByEmail(@Query('email') email: string) {
        if (!email) return { ok: true, workspaces: [] };
        const workspaces = await this.workspacesService.findByEmail(email);
        return { ok: true, workspaces: workspaces.map(mapWorkspace) };
    }

    @Post(':id/members')
    async addMember(
        @Param('id', ParseIntPipe) id: number,
        @Body('userId') userId: number,
    ) {
        const workspace = await this.workspacesService.addMember(id, userId);
        return { ok: true, workspace: mapWorkspace(workspace) };
    }
}
