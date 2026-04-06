import { Injectable } from '@nestjs/common';
import { Message } from '../entities/message.entity';
import { User } from '../../users/entities/user.entity';

@Injectable()
export class MessageMapperService {
    publicUser(user: User | null | undefined) {
        if (!user) return undefined;
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            display_name: user.display_name,
            avatar: user.avatar,
            status: user.status,
        };
    }

    mapMessageForClient(m: Message) {
        return {
            id: m.id,
            sender_id: m.sender_id,
            channel_id: m.channel_id,
            parent_id: m.parent_id,
            content: m.content,
            created_at: m.created_at,
            updated_at: m.updated_at,
            sender: this.publicUser(m.sender),
            emoticons: (m.emoticons ?? []).map((e) => ({
                id: e.id,
                message_id: e.message_id,
                code: e.code,
                creator_id: e.creator_id,
                created_at: e.created_at,
                updated_at: e.updated_at,
                creator: this.publicUser(e.creator),
            })),
            files: (m.files ?? []).map((f) => ({
                id: f.id,
                message_id: f.message_id,
                url: f.path,
                name: f.original_name ?? f.path.split('/').pop() ?? 'file',
                mime_type: f.mimetype ?? 'application/octet-stream',
            })),
        };
    }
}
