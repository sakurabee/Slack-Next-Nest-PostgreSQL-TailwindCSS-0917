import { Test, TestingModule } from '@nestjs/testing';
import { MessageMapperService } from './message-mapper.service';
import { Message } from '../entities/message.entity';
import { User } from '../../users/entities/user.entity';

const mockUser = (id = 1): Partial<User> => ({
    id, name: 'Alice', email: 'alice@x.com', display_name: 'Alice A', avatar: null, status: 'online',
});

const mockMessage = (overrides: Partial<Message> = {}): Message => ({
    id: 1, sender_id: 1, channel_id: 1, parent_id: null, content: 'Hello',
    sender: mockUser() as User, channel: null as any,
    emoticons: [], files: [],
    created_at: new Date(), updated_at: new Date(), ...overrides,
} as Message);

describe('MessageMapperService', () => {
    let service: MessageMapperService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [MessageMapperService],
        }).compile();
        service = module.get<MessageMapperService>(MessageMapperService);
    });

    describe('publicUser', () => {
        it('returns undefined for null user', () => {
            expect(service.publicUser(null)).toBeUndefined();
        });

        it('maps user fields correctly', () => {
            const result = service.publicUser(mockUser() as User);
            expect(result?.id).toBe(1);
            expect(result?.email).toBe('alice@x.com');
            expect(result).not.toHaveProperty('password');
        });
    });

    describe('mapMessageForClient', () => {
        it('maps message fields correctly', () => {
            const result = service.mapMessageForClient(mockMessage());
            expect(result.id).toBe(1);
            expect(result.content).toBe('Hello');
            expect(result.sender?.email).toBe('alice@x.com');
            expect(result.emoticons).toEqual([]);
            expect(result.files).toEqual([]);
        });

        it('maps emoticons with creator', () => {
            const msg = mockMessage({
                emoticons: [{
                    id: 1, message_id: 1, code: 201, creator_id: 1,
                    creator: mockUser() as User, message: null as any,
                    created_at: new Date(), updated_at: new Date(),
                }],
            });
            const result = service.mapMessageForClient(msg);
            expect(result.emoticons[0].code).toBe(201);
            expect(result.emoticons[0].creator?.id).toBe(1);
        });

        it('maps files with url and name', () => {
            const msg = mockMessage({
                files: [{
                    id: 1, message_id: 1, path: '/image/files/test.png',
                    original_name: 'test.png', mimetype: 'image/png',
                    creator_id: 1, creator: null as any, message: null as any,
                    created_at: new Date(),
                }],
            });
            const result = service.mapMessageForClient(msg);
            expect(result.files[0].url).toBe('/image/files/test.png');
            expect(result.files[0].name).toBe('test.png');
            expect(result.files[0].mime_type).toBe('image/png');
        });
    });
});
