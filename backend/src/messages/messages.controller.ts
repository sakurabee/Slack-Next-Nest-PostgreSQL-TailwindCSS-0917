import {
    Body, Controller, Delete, Get, Param, Post, Query, Req, Res,
    UploadedFiles, UseInterceptors, BadRequestException, NotFoundException, ParseIntPipe,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import type { Request, Response } from 'express';
import { existsSync } from 'fs';
import { MessagesFacadeService } from './services/messages-facade.service';

function getWorkspaceParams(req: Request, workspaceIdStr?: string) {
    const userId = Number((req as any)?.user?.sub);
    const workspaceId = Number(workspaceIdStr);
    return { userId, workspaceId, valid: Number.isFinite(userId) && Number.isFinite(workspaceId) && workspaceId > 0 };
}

@Controller('messages')
export class MessagesController {
    constructor(private readonly messagesService: MessagesFacadeService) { }

    @Get('search')
    async searchMessages(@Req() req: Request, @Query('q') q?: string, @Query('workspace_id') wsId?: string) {
        const { userId, workspaceId, valid } = getWorkspaceParams(req, wsId);
        if (!valid) return { ok: false, error: 'not_authed' };
        if (!q || q.trim().length === 0) return { ok: true, results: [] };
        return { ok: true, results: await this.messagesService.searchMessages(userId, workspaceId, q.trim()) };
    }

    @Get('activity')
    async getActivity(@Req() req: Request, @Query('workspace_id') wsId?: string) {
        const { userId, workspaceId, valid } = getWorkspaceParams(req, wsId);
        if (!valid) return { ok: false, error: 'not_authed' };
        return { ok: true, items: await this.messagesService.getActivityFeed(userId, workspaceId) };
    }

    @Get('threads')
    async getThreads(@Req() req: Request, @Query('workspace_id') wsId?: string) {
        const { userId, workspaceId, valid } = getWorkspaceParams(req, wsId);
        if (!valid) return { ok: false, error: 'not_authed' };
        return { ok: true, items: await this.messagesService.getThreadedMessages(userId, workspaceId) };
    }

    @Get('sent')
    async getSent(@Req() req: Request, @Query('workspace_id') wsId?: string) {
        const { userId, workspaceId, valid } = getWorkspaceParams(req, wsId);
        if (!valid) return { ok: false, error: 'not_authed' };
        return { ok: true, items: await this.messagesService.getSentMessages(userId, workspaceId) };
    }

    @Get('workspace-files')
    async getWorkspaceFiles(@Req() req: Request, @Query('workspace_id') wsId?: string) {
        const { userId, workspaceId, valid } = getWorkspaceParams(req, wsId);
        if (!valid) return { ok: false, error: 'not_authed' };
        return { ok: true, files: await this.messagesService.getWorkspaceFiles(userId, workspaceId) };
    }

    @Get('bookmarks')
    async getBookmarks(@Req() req: Request, @Query('workspace_id') wsId?: string) {
        const { userId, workspaceId, valid } = getWorkspaceParams(req, wsId);
        if (!valid) return { ok: false, error: 'not_authed' };
        return { ok: true, messageIds: await this.messagesService.getBookmarkedMessageIds(userId, workspaceId) };
    }

    @Post('upload')
    @UseInterceptors(FilesInterceptor('files', 20, { storage: diskStorage({ destination: 'public/image/files', filename: (_r: any, f: any, cb: any) => cb(null, `file-${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(f.originalname || '').toLowerCase() || ''}`) }) }))
    uploadFiles(@UploadedFiles() files: any[]) {
        if (!files || files.length === 0) throw new BadRequestException('No files uploaded');
        return files.map((f) => ({ originalName: f.originalname, path: `/image/files/${f.filename}`, mimetype: f.mimetype, size: f.size }));
    }

    @Get('download/:filename')
    downloadFile(@Param('filename') filename: string, @Res() res: Response) {
        const safe = filename.replace(/[^a-zA-Z0-9._-]/g, '');
        const filePath = join(process.cwd(), 'public', 'image', 'files', safe);
        if (!existsSync(filePath)) throw new NotFoundException('File not found');
        res.download(filePath, safe);
    }

    @Post('forward')
    async forwardMessage(@Req() req: Request, @Body() body: { channel_id: number; content?: string; forwarded_content?: string; forwarded_from?: string; send_at?: string }) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const sendAt = body.send_at ? new Date(body.send_at) : null;
        if (sendAt && sendAt > new Date()) {
            const s = await this.messagesService.scheduleForward({ sender_id: userId, channel_id: body.channel_id, content: body.content ?? '', forwarded_content: body.forwarded_content ?? null, forwarded_from: body.forwarded_from ?? null, send_at: sendAt });
            return { ok: true, scheduled: true, id: s.id, send_at: s.send_at };
        }
        const m = await this.messagesService.forwardNow({ sender_id: userId, channel_id: body.channel_id, content: body.content ?? '', forwarded_content: body.forwarded_content ?? null, forwarded_from: body.forwarded_from ?? null });
        return { ok: true, scheduled: false, message_id: m.id };
    }

    @Delete('channel/:channelId')
    async deleteAllChannelMessages(@Param('channelId', ParseIntPipe) channelId: number, @Req() req: Request) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        return { ok: true, ...await this.messagesService.deleteAllChannelMessages(channelId, userId) };
    }

    @Delete(':id')
    async deleteMessage(@Param('id', ParseIntPipe) messageId: number, @Req() req: Request) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        return { ok: true, ...await this.messagesService.deleteMessageAsAdmin(messageId, userId) };
    }

    @Post(':id/bookmark')
    async toggleBookmark(@Param('id', ParseIntPipe) messageId: number, @Req() req: Request) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        return { ok: true, ...await this.messagesService.toggleBookmark(userId, messageId) };
    }
}
