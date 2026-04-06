import { diskStorage } from 'multer';
import { extname } from 'path';

export function avatarStorage(prefix: string) {
    return {
        storage: diskStorage({
            destination: 'public/image/avatar',
            filename: (_req: any, file: any, cb: any) => {
                const ext = extname(file.originalname).toLowerCase() || '.png';
                cb(null, `${prefix}${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`);
            },
        }),
        fileFilter: (_req: any, file: any, cb: any) => {
            if (!file.mimetype?.startsWith('image/')) return cb(null, false);
            cb(null, true);
        },
        limits: { fileSize: 5 * 1024 * 1024 },
    };
}
