import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Query,
    Req,
    Res,
    UploadedFiles,
    UseInterceptors,
    BadRequestException,
    NotFoundException,
    ParseIntPipe,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import type { Request, Response } from 'express';
import { existsSync } from 'fs';
import { MessagesService } from './messages.service';

@Controller('messages')
export class MessagesController {
    constructor(private readonly messagesService: MessagesService) { }

    /** Search messages by content within a workspace. */
    @Get('search')
    async searchMessages(
        @Req() req: Request,
        @Query('q') q?: string,
        @Query('workspace_id') workspaceIdStr?: string,
    ) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const workspaceId = Number(workspaceIdStr);
        if (!Number.isFinite(workspaceId) || workspaceId <= 0) return { ok: false, error: 'workspace_id_required' };
        if (!q || q.trim().length === 0) return { ok: true, results: [] };
        const results = await this.messagesService.searchMessages(userId, workspaceId, q.trim());
        return { ok: true, results };
    }

    /** Activity feed: most recent message per channel for the current user within a workspace. */
    @Get('activity')
    async getActivity(@Req() req: Request, @Query('workspace_id') workspaceIdStr?: string) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const workspaceId = Number(workspaceIdStr);
        if (!Number.isFinite(workspaceId) || workspaceId <= 0) return { ok: false, error: 'workspace_id_required' };
        const items = await this.messagesService.getActivityFeed(userId, workspaceId);
        return { ok: true, items };
    }

    /** Threads feed: all parent messages that have at least one reply within a workspace. */
    @Get('threads')
    async getThreads(@Req() req: Request, @Query('workspace_id') workspaceIdStr?: string) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const workspaceId = Number(workspaceIdStr);
        if (!Number.isFinite(workspaceId) || workspaceId <= 0) return { ok: false, error: 'workspace_id_required' };
        const items = await this.messagesService.getThreadedMessages(userId, workspaceId);
        return { ok: true, items };
    }

    /** Sent feed: all messages sent by the current user within a workspace. */
    @Get('sent')
    async getSent(@Req() req: Request, @Query('workspace_id') workspaceIdStr?: string) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const workspaceId = Number(workspaceIdStr);
        if (!Number.isFinite(workspaceId) || workspaceId <= 0) return { ok: false, error: 'workspace_id_required' };
        const items = await this.messagesService.getSentMessages(userId, workspaceId);
        return { ok: true, items };
    }

    @Post('upload')
    @UseInterceptors(
        FilesInterceptor('files', 20, {
            storage: diskStorage({
                destination: 'public/image/files',
                filename: (_req: any, file: any, cb: any) => {
                    const safeExt = extname(file.originalname || '').toLowerCase() || '';
                    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
                    cb(null, `file-${unique}${safeExt}`);
                },
            }),
        }),
    )
    uploadFiles(@UploadedFiles() files: any[]) {
        if (!files || files.length === 0) {
            throw new BadRequestException('No files uploaded');
        }
        return files.map((f) => ({
            originalName: f.originalname,
            path: `/image/files/${f.filename}`,
            mimetype: f.mimetype,
            size: f.size,
        }));
    }

    @Get('download/:filename')
    downloadFile(@Param('filename') filename: string, @Res() res: Response) {
        const safe = filename.replace(/[^a-zA-Z0-9._-]/g, '');
        const filePath = join(process.cwd(), 'public', 'image', 'files', safe);
        if (!existsSync(filePath)) {
            throw new NotFoundException('File not found');
        }
        res.download(filePath, safe);
    }

    /** Workspace files uploaded in the last 7 days. */
    @Get('workspace-files')
    async getWorkspaceFiles(@Req() req: Request, @Query('workspace_id') workspaceIdStr?: string) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const workspaceId = Number(workspaceIdStr);
        if (!Number.isFinite(workspaceId) || workspaceId <= 0) return { ok: false, error: 'workspace_id_required' };
        const files = await this.messagesService.getWorkspaceFiles(userId, workspaceId);
        return { ok: true, files };
    }

    /** POST /messages/forward — forward a message via REST (immediate or scheduled) */
    @Post('forward')
    async forwardMessage(
        @Req() req: Request,
        @Body() body: {
            channel_id: number;
            content?: string;
            forwarded_content?: string;
            forwarded_from?: string;
            send_at?: string;
        },
    ) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };

        const sendAt = body.send_at ? new Date(body.send_at) : null;

        if (sendAt && sendAt > new Date()) {
            const scheduled = await this.messagesService.scheduleForward({
                sender_id: userId,
                channel_id: body.channel_id,
                content: body.content ?? '',
                forwarded_content: body.forwarded_content ?? null,
                forwarded_from: body.forwarded_from ?? null,
                send_at: sendAt,
            });
            return { ok: true, scheduled: true, id: scheduled.id, send_at: scheduled.send_at };
        }

        const message = await this.messagesService.forwardNow({
            sender_id: userId,
            channel_id: body.channel_id,
            content: body.content ?? '',
            forwarded_content: body.forwarded_content ?? null,
            forwarded_from: body.forwarded_from ?? null,
        });
        return { ok: true, scheduled: false, message_id: message.id };
    }

    /** DELETE /messages/channel/:channelId — delete all messages in a channel (creator only) */
    @Delete('channel/:channelId')
    async deleteAllChannelMessages(
        @Param('channelId', ParseIntPipe) channelId: number,
        @Req() req: Request,
    ) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const result = await this.messagesService.deleteAllChannelMessages(channelId, userId);
        return { ok: true, ...result };
    }

    /** DELETE /messages/:id — delete a single message (sender only) */
    @Delete(':id')
    async deleteMessage(
        @Param('id', ParseIntPipe) messageId: number,
        @Req() req: Request,
    ) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const message = await this.messagesService.findMessageById(messageId);
        if (!message) return { ok: false, error: 'not_found' };
        if (message.sender_id !== userId) return { ok: false, error: 'forbidden' };
        const result = await this.messagesService.deleteMessage({ id: messageId });
        return { ok: true, ...result };
    }

    /** POST /messages/:id/bookmark — toggle bookmark for the current user */
    @Post(':id/bookmark')
    async toggleBookmark(
        @Param('id', ParseIntPipe) messageId: number,
        @Req() req: Request,
    ) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const result = await this.messagesService.toggleBookmark(userId, messageId);
        return { ok: true, ...result };
    }

    /** GET /messages/bookmarks?workspace_id=X — get bookmarked message IDs for current user */
    @Get('bookmarks')
    async getBookmarks(
        @Req() req: Request,
        @Query('workspace_id') workspaceIdStr?: string,
    ) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const workspaceId = Number(workspaceIdStr);
        if (!Number.isFinite(workspaceId) || workspaceId <= 0) return { ok: false, error: 'workspace_id_required' };
        const messageIds = await this.messagesService.getBookmarkedMessageIds(userId, workspaceId);
        return { ok: true, messageIds };
    }
}
