import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UserCrudService } from './user-crud.service';
import { User } from '../entities/user.entity';

const mockUser = (overrides: Partial<User> = {}): User => ({
    id: 1, name: 'Alice', email: 'alice@example.com', password: 'hashed',
    avatar: null, display_name: 'Alice A', status: 'online', title: null,
    name_pronunciation: null, timezone: null, is_admin: false,
    channels: [], workspaces: [], sentMessages: [], emoticons: [], files: [],
    createdAt: new Date(), updatedAt: new Date(), ...overrides,
} as User);

describe('UserCrudService', () => {
    let service: UserCrudService;
    let repo: any;

    beforeEach(async () => {
        repo = {
            find: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                UserCrudService,
                { provide: getRepositoryToken(User), useValue: repo },
            ],
        }).compile();

        service = module.get<UserCrudService>(UserCrudService);
    });

    it('findAll returns mapped public users', async () => {
        repo.find.mockResolvedValue([mockUser()]);
        const result = await service.findAll();
        expect(result).toHaveLength(1);
        expect(result[0]).not.toHaveProperty('password');
        expect(result[0].email).toBe('alice@example.com');
    });

    it('findOne returns null when user not found', async () => {
        repo.findOne.mockResolvedValue(null);
        const result = await service.findOne('99');
        expect(result).toBeNull();
    });

    it('findOne returns public user when found', async () => {
        repo.findOne.mockResolvedValue(mockUser());
        const result = await service.findOne('1');
        expect(result?.email).toBe('alice@example.com');
        expect(result).not.toHaveProperty('password');
    });

    it('listPeersForChat excludes requester', async () => {
        repo.find.mockResolvedValue([mockUser({ id: 2, email: 'bob@example.com', name: 'Bob' })]);
        const result = await service.listPeersForChat(1);
        expect(result.ok).toBe(true);
        expect(result.members[0].id).toBe(2);
    });

    it('remove calls delete and returns deleted flag', async () => {
        repo.delete.mockResolvedValue({ affected: 1 });
        const result = await service.remove('1');
        expect(repo.delete).toHaveBeenCalledWith(1);
        expect(result.deleted).toBe(true);
    });

    it('updateStatus calls update with correct args', async () => {
        repo.update.mockResolvedValue({ affected: 1 });
        await service.updateStatus(1, 'away');
        expect(repo.update).toHaveBeenCalledWith(1, { status: 'away' });
    });
});
