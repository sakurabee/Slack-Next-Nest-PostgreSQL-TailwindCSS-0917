import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { MessageBookmarkService } from './message-bookmark.service';
import { Bookmark } from '../entities/bookmark.entity';

const mockBookmark = (overrides: Partial<Bookmark> = {}): Bookmark => ({
    id: 1, user_id: 1, message_id: 1,
    user: null as any, message: null as any,
    created_at: new Date(), ...overrides,
} as Bookmark);

describe('MessageBookmarkService', () => {
    let service: MessageBookmarkService;
    let repo: any;

    beforeEach(async () => {
        repo = {
            findOne: jest.fn(), create: jest.fn(), save: jest.fn(), remove: jest.fn(),
            createQueryBuilder: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                MessageBookmarkService,
                { provide: getRepositoryToken(Bookmark), useValue: repo },
            ],
        }).compile();

        service = module.get<MessageBookmarkService>(MessageBookmarkService);
    });

    describe('toggleBookmark', () => {
        it('removes existing bookmark and returns bookmarked=false', async () => {
            repo.findOne.mockResolvedValue(mockBookmark());
            repo.remove.mockResolvedValue(undefined);
            const result = await service.toggleBookmark(1, 1);
            expect(result.bookmarked).toBe(false);
            expect(repo.remove).toHaveBeenCalled();
        });

        it('creates new bookmark and returns bookmarked=true', async () => {
            repo.findOne.mockResolvedValue(null);
            const bm = mockBookmark();
            repo.create.mockReturnValue(bm);
            repo.save.mockResolvedValue(bm);
            const result = await service.toggleBookmark(1, 1);
            expect(result.bookmarked).toBe(true);
        });
    });

    describe('isBookmarked', () => {
        it('returns true when bookmark exists', async () => {
            repo.findOne.mockResolvedValue(mockBookmark());
            expect(await service.isBookmarked(1, 1)).toBe(true);
        });

        it('returns false when bookmark does not exist', async () => {
            repo.findOne.mockResolvedValue(null);
            expect(await service.isBookmarked(1, 1)).toBe(false);
        });
    });

    describe('getBookmarkedMessageIds', () => {
        it('returns empty array when no channel ids', async () => {
            const result = await service.getBookmarkedMessageIds(1, []);
            expect(result).toEqual([]);
        });

        it('returns message ids from query builder', async () => {
            const qb = {
                innerJoin: jest.fn().mockReturnThis(),
                where: jest.fn().mockReturnThis(),
                andWhere: jest.fn().mockReturnThis(),
                select: jest.fn().mockReturnThis(),
                getRawMany: jest.fn().mockResolvedValue([{ message_id: 5 }, { message_id: 10 }]),
            };
            repo.createQueryBuilder.mockReturnValue(qb);
            const result = await service.getBookmarkedMessageIds(1, [1, 2]);
            expect(result).toEqual([5, 10]);
        });
    });
});
