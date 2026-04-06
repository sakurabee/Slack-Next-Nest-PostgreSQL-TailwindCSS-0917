import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bookmark } from '../entities/bookmark.entity';

@Injectable()
export class MessageBookmarkService {
    constructor(
        @InjectRepository(Bookmark)
        private readonly bookmarkRepository: Repository<Bookmark>,
    ) { }

    async toggleBookmark(userId: number, messageId: number): Promise<{ bookmarked: boolean }> {
        const existing = await this.bookmarkRepository.findOne({
            where: { user_id: userId, message_id: messageId },
        });
        if (existing) {
            await this.bookmarkRepository.remove(existing);
            return { bookmarked: false };
        }
        const bookmark = this.bookmarkRepository.create({ user_id: userId, message_id: messageId });
        await this.bookmarkRepository.save(bookmark);
        return { bookmarked: true };
    }

    async getBookmarkedMessageIds(userId: number, channelIds: number[]): Promise<number[]> {
        if (channelIds.length === 0) return [];
        const bookmarks = await this.bookmarkRepository
            .createQueryBuilder('b')
            .innerJoin('b.message', 'm')
            .where('b.user_id = :uid', { uid: userId })
            .andWhere('m.channel_id IN (:...cids)', { cids: channelIds })
            .select('b.message_id', 'message_id')
            .getRawMany<{ message_id: number }>();
        return bookmarks.map((b) => Number(b.message_id));
    }

    async isBookmarked(userId: number, messageId: number): Promise<boolean> {
        const existing = await this.bookmarkRepository.findOne({
            where: { user_id: userId, message_id: messageId },
        });
        return !!existing;
    }
}
