import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { BadRequestException, ConflictException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { UserAuthService } from './user-auth.service';
import { User } from '../entities/user.entity';
import { WorkspacesService } from '../../workspaces/workspaces.service';

const mockUser = (overrides: Partial<User> = {}): User => ({
    id: 1, name: 'Alice', email: 'alice@example.com', password: 'hashed',
    avatar: null, display_name: null, status: 'online', title: null,
    name_pronunciation: null, timezone: null, is_admin: false,
    channels: [], workspaces: [], sentMessages: [], emoticons: [], files: [],
    createdAt: new Date(), updatedAt: new Date(), ...overrides,
} as User);

describe('UserAuthService', () => {
    let service: UserAuthService;
    let usersRepo: any;
    let jwtService: any;
    let workspacesService: any;

    beforeEach(async () => {
        usersRepo = {
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            count: jest.fn(),
        };
        jwtService = { sign: jest.fn().mockReturnValue('mock-token') };
        workspacesService = { processInvitesForNewUser: jest.fn() };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                UserAuthService,
                { provide: getRepositoryToken(User), useValue: usersRepo },
                { provide: JwtService, useValue: jwtService },
                { provide: WorkspacesService, useValue: workspacesService },
            ],
        }).compile();

        service = module.get<UserAuthService>(UserAuthService);
    });

    describe('create', () => {
        const dto = { name: 'Alice', email: 'alice@example.com', password: 'pass1234', confirm: 'pass1234' };

        it('throws BadRequestException when passwords do not match', async () => {
            await expect(service.create({ ...dto, confirm: 'wrong' })).rejects.toThrow(BadRequestException);
        });

        it('throws ConflictException when email already exists', async () => {
            usersRepo.findOne.mockResolvedValue(mockUser());
            await expect(service.create(dto)).rejects.toThrow(ConflictException);
        });

        it('creates user and returns token', async () => {
            usersRepo.findOne.mockResolvedValue(null);
            usersRepo.count.mockResolvedValue(1);
            const saved = mockUser();
            usersRepo.create.mockReturnValue(saved);
            usersRepo.save.mockResolvedValue(saved);

            const result = await service.create(dto);

            expect(usersRepo.save).toHaveBeenCalled();
            expect(workspacesService.processInvitesForNewUser).toHaveBeenCalledWith(saved.id, saved.email);
            expect(result.accessToken).toBe('mock-token');
            expect(result.user.email).toBe(saved.email);
        });

        it('sets is_admin=true for first user', async () => {
            usersRepo.findOne.mockResolvedValue(null);
            usersRepo.count.mockResolvedValue(0);
            const saved = mockUser({ is_admin: true });
            usersRepo.create.mockReturnValue(saved);
            usersRepo.save.mockResolvedValue(saved);

            const result = await service.create(dto);
            expect(result.user.is_admin).toBe(true);
        });
    });

    describe('login', () => {
        it('throws NotFoundException when user not found', async () => {
            usersRepo.findOne.mockResolvedValue(null);
            await expect(service.login({ email: 'x@x.com', password: 'pw' })).rejects.toThrow(NotFoundException);
        });

        it('throws UnauthorizedException on wrong password', async () => {
            usersRepo.findOne.mockResolvedValue(mockUser({ password: await bcrypt.hash('correct', 10) }));
            await expect(service.login({ email: 'alice@example.com', password: 'wrong' })).rejects.toThrow(UnauthorizedException);
        });

        it('returns token on valid credentials', async () => {
            const hashed = await bcrypt.hash('pass1234', 10);
            usersRepo.findOne.mockResolvedValue(mockUser({ password: hashed }));

            const result = await service.login({ email: 'alice@example.com', password: 'pass1234' });
            expect(result.accessToken).toBe('mock-token');
            expect(result.user.email).toBe('alice@example.com');
        });
    });
});
