import {
    Controller,
    Get,
    Post,
    Param,
    Req,
    Res,
    UploadedFiles,
    UseInterceptors,
    BadRequestException,
    NotFoundException,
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

    /** Activity feed: most recent message per channel for the current user. */
    @Get('activity')
    async getActivity(@Req() req: Request) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const items = await this.messagesService.getActivityFeed(userId);
        return { ok: true, items };
    }

    /** Threads feed: all parent messages that have at least one reply. */
    @Get('threads')
    async getThreads(@Req() req: Request) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const items = await this.messagesService.getThreadedMessages(userId);
        return { ok: true, items };
    }

    /** Sent feed: all messages sent by the current user, newest-first. */
    @Get('sent')
    async getSent(@Req() req: Request) {
        const userId = Number((req as any)?.user?.sub);
        if (!Number.isFinite(userId)) return { ok: false, error: 'not_authed' };
        const items = await this.messagesService.getSentMessages(userId);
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
            // No fileSize limit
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
        // Prevent path traversal
        const safe = filename.replace(/[^a-zA-Z0-9._-]/g, '');
        const filePath = join(process.cwd(), 'public', 'image', 'files', safe);
        if (!existsSync(filePath)) {
            throw new NotFoundException('File not found');
        }
        res.download(filePath, safe);
    }
}
