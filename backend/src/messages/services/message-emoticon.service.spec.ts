import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { MessageEmoticonService } from './message-emoticon.service';
import { Emoticon } from '../entities/emoticon.entity';

const mockEmoticon = (overrides: Partial<Emoticon> = {}): Emoticon => ({
    id: 1, message_id: 1, code: 201, creator_id: 1,
    creator: null as any, message: null as any,
    created_at: new Date(), updated_at: new Date(), ...overrides,
} as Emoticon);

describe('MessageEmoticonService', () => {
    let service: MessageEmoticonService;
    let repo: any;

    beforeEach(async () => {
        repo = { create: jest.fn(), save: jest.fn(), findOne: jest.fn(), remove: jest.fn() };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                MessageEmoticonService,
                { provide: getRepositoryToken(Emoticon), useValue: repo },
            ],
        }).compile();

        service = module.get<MessageEmoticonService>(MessageEmoticonService);
    });

    describe('createEmoticon', () => {
        it('creates and saves emoticon', async () => {
            const e = mockEmoticon();
            repo.create.mockReturnValue(e);
            repo.save.mockResolvedValue(e);
            const result = await service.createEmoticon({ code: 201, message_id: 1, creator_id: 1 });
            expect(repo.save).toHaveBeenCalled();
            expect(result.code).toBe(201);
        });
    });

    describe('toggleEmoticon', () => {
        it('removes existing emoticon and returns removed action', async () => {
            const e = mockEmoticon();
            repo.findOne.mockResolvedValue(e);
            repo.remove.mockResolvedValue(undefined);
            const result = await service.toggleEmoticon({ code: 201, message_id: 1, creator_id: 1 });
            expect(result.action).toBe('removed');
            expect(repo.remove).toHaveBeenCalledWith(e);
        });

        it('creates new emoticon and returns added action', async () => {
            repo.findOne.mockResolvedValue(null);
            const e = mockEmoticon();
            repo.create.mockReturnValue(e);
            repo.save.mockResolvedValue(e);
            const result = await service.toggleEmoticon({ code: 201, message_id: 1, creator_id: 1 });
            expect(result.action).toBe('added');
        });
    });
});
