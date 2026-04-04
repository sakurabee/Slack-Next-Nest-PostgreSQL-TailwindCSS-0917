import {
    Body,
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Patch,
    Query,
    Req,
    UploadedFile,
    UseInterceptors,
} from '@nestjs/common';
import type { Request } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { WorkspacesService } from './workspaces.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { InviteMembersDto } from './dto/invite-members.dto';

function mapMember(m: any) {
    return {
        id: m.id,
        name: m.name,
        display_name: m.display_name,
        email: m.email,
        avatar: m.avatar,
        status: m.status,
    };
}

function mapWorkspace(w: any) {
    return {
        id: w.id,
        name: w.name,
        avatar: w.avatar,
        creator_id: w.creator?.id ?? w.creator_id,
        creator_email: w.creator?.email ?? null,
        creator_name: w.creator?.display_name ?? w.creator?.name ?? null,
        memberCount: (w.members ?? []).length,
        members: (w.members ?? []).map(mapMember),
        created_at: w.created_at,
    };
}

@Controller('workspaces')
export class WorkspacesController {
    constructor(private readonly workspacesService: WorkspacesService) { }

    /** POST /workspaces — create workspace (Step 1) */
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

    /** GET /workspaces/:id */
    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        const workspace = await this.workspacesService.findOne(id);
        if (!workspace) return { ok: false, error: 'not_found' };
        return { ok: true, workspace: mapWorkspace(workspace) };
    }

    /**
     * PATCH /workspaces/:id/profile — Step 2: update display_name via JSON
     */
    @Patch(':id/profile')
    async updateProfile(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateProfileDto,
        @Req() req: Request,
    ) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) {
            return { ok: false, error: 'not_authed' };
        }
        const workspace = await this.workspacesService.updateCreatorProfile(
            id,
            userId,
            dto.displayName ?? '',
            dto.avatar,
        );
        return { ok: true, workspace: workspace ? mapWorkspace(workspace) : null };
    }

    /**
     * PATCH /workspaces/:id/avatar — upload workspace creator avatar (optional)
     */
    @Patch(':id/avatar')
    @UseInterceptors(
        FileInterceptor('avatar', {
            storage: diskStorage({
                destination: 'public/image/avatar',
                filename: (_req, file, cb) => {
                    const ext = extname(file.originalname).toLowerCase() || '.png';
                    cb(null, `avatar-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`);
                },
            }),
            fileFilter: (_req, file, cb) => {
                if (!file.mimetype?.startsWith('image/')) return cb(null, false);
                cb(null, true);
            },
            limits: { fileSize: 5 * 1024 * 1024 },
        }),
    )
    async uploadAvatar(
        @Param('id', ParseIntPipe) id: number,
        @Req() req: Request,
        @UploadedFile() avatarFile?: any,
    ) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) {
            return { ok: false, error: 'not_authed' };
        }
        if (!avatarFile?.filename) {
            return { ok: false, error: 'no_file' };
        }
        const avatarUrl = `/image/avatar/${avatarFile.filename}`;
        const workspace = await this.workspacesService.updateCreatorProfile(
            id,
            userId,
            '',
            avatarUrl,
        );
        return { ok: true, avatarUrl, workspace: workspace ? mapWorkspace(workspace) : null };
    }

    /**
     * POST /workspaces/:id/invite — Step 3: invite members by email
     * Stores emails in workspace_invites; does NOT create stub users.
     */
    @Post(':id/invite')
    async invite(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: InviteMembersDto,
        @Req() req: Request,
    ) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) {
            return { ok: false, error: 'not_authed' };
        }
        const workspace = await this.workspacesService.inviteMembers(id, dto.emails ?? []);
        return { ok: true, workspace: mapWorkspace(workspace) };
    }

    /** GET /workspaces/:id/invites/check?email= — check if email is already invited */
    @Get(':id/invites/check')
    async checkInvite(
        @Param('id', ParseIntPipe) id: number,
        @Query('email') email: string,
    ) {
        if (!email) return { ok: true, isDuplicate: false };
        const isDuplicate = await this.workspacesService.isEmailInvited(id, email);
        return { ok: true, isDuplicate };
    }

    /** POST /workspaces/:id/members — add a single member by userId */
    @Post(':id/members')
    async addMember(
        @Param('id', ParseIntPipe) id: number,
        @Body('userId') userId: number,
    ) {
        const workspace = await this.workspacesService.addMember(id, userId);
        return { ok: true, workspace: mapWorkspace(workspace) };
    }

    /** GET /workspaces/:id/channels — non-DM channels for a workspace */
    @Get(':id/channels')
    async getChannels(@Param('id', ParseIntPipe) id: number) {
        const channels = await this.workspacesService.getChannels(id);
        return {
            ok: true,
            channels: channels.map((c) => ({
                id: c.id,
                name: c.name,
                is_private: c.isPrivate,
                isDM: c.isDM,
                workspace_id: c.workspace_id,
                creator_id: c.creator?.id,
                members: (c.members ?? []).map((m) => ({
                    id: m.id,
                    name: m.name,
                    display_name: m.display_name,
                    email: m.email,
                    avatar: m.avatar,
                    status: m.status,
                })),
                created_at: c.created_at,
            })),
        };
    }

    /** GET /workspaces/:id/members — all members of a workspace */
    @Get(':id/members')
    async getMembers(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
        const requesterId = Number((req as any)?.user?.sub);
        const members = await this.workspacesService.getMembers(id);
        return {
            ok: true,
            members: members
                .filter((m) => m.id !== requesterId)
                .map((m) => ({
                    id: m.id,
                    name: m.name,
                    email: m.email,
                    display_name: m.display_name,
                    avatar: m.avatar,
                    status: m.status ?? 'online',
                    title: m.title ?? null,
                })),
        };
    }
}
