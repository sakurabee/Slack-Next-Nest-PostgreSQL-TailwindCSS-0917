import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { ChannelCrudService } from './channel-crud.service';
import { Channel } from '../entities/channel.entity';
import { User } from '../../users/entities/user.entity';

const mockUser = (id = 1): Partial<User> => ({ id, name: `User${id}`, email: `u${id}@x.com` });
const mockChannel = (overrides: Partial<Channel> = {}): Channel => ({
    id: 1, name: 'general', isPrivate: false, isDM: false,
    workspace_id: 1, creator: mockUser() as User, members: [],
    messages: [], created_at: new Date(), updated_at: new Date(), ...overrides,
} as Channel);

describe('ChannelCrudService', () => {
    let service: ChannelCrudService;
    let channelsRepo: any;
    let usersRepo: any;

    beforeEach(async () => {
        channelsRepo = { findOne: jest.fn(), find: jest.fn(), create: jest.fn(), save: jest.fn(), remove: jest.fn() };
        usersRepo = { findOneBy: jest.fn(), findBy: jest.fn() };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ChannelCrudService,
                { provide: getRepositoryToken(Channel), useValue: channelsRepo },
                { provide: getRepositoryToken(User), useValue: usersRepo },
            ],
        }).compile();

        service = module.get<ChannelCrudService>(ChannelCrudService);
    });

    describe('createChannel', () => {
        const dto = { name: 'dev', workspace_id: 1, isPrivate: false };

        it('throws BadRequestException when workspace_id missing', async () => {
            await expect(service.createChannel({ name: 'dev' } as any, 1)).rejects.toThrow(BadRequestException);
        });

        it('throws NotFoundException when creator not found', async () => {
            usersRepo.findOneBy.mockResolvedValue(null);
            await expect(service.createChannel(dto, 1)).rejects.toThrow(NotFoundException);
        });

        it('throws ConflictException when name taken', async () => {
            usersRepo.findOneBy.mockResolvedValue(mockUser());
            channelsRepo.findOne.mockResolvedValue(mockChannel());
            await expect(service.createChannel(dto, 1)).rejects.toThrow(ConflictException);
        });

        it('creates and returns channel', async () => {
            usersRepo.findOneBy.mockResolvedValue(mockUser());
            channelsRepo.findOne.mockResolvedValue(null);
            const ch = mockChannel({ name: 'dev' });
            channelsRepo.create.mockReturnValue(ch);
            channelsRepo.save.mockResolvedValue(ch);

            const result = await service.createChannel(dto, 1);
            expect(result.name).toBe('dev');
        });
    });

    describe('deleteChannel', () => {
        it('throws NotFoundException when channel not found', async () => {
            channelsRepo.findOne.mockResolvedValue(null);
            await expect(service.deleteChannel(99, 1)).rejects.toThrow(NotFoundException);
        });

        it('throws BadRequestException when requester is not creator', async () => {
            channelsRepo.findOne.mockResolvedValue(mockChannel({ creator: mockUser(2) as User }));
            await expect(service.deleteChannel(1, 1)).rejects.toThrow(BadRequestException);
        });

        it('removes channel and returns deleted flag', async () => {
            channelsRepo.findOne.mockResolvedValue(mockChannel({ creator: mockUser(1) as User }));
            channelsRepo.remove.mockResolvedValue(undefined);
            const result = await service.deleteChannel(1, 1);
            expect(result.deleted).toBe(true);
        });
    });

    describe('renameChannel', () => {
        it('throws NotFoundException when channel not found', async () => {
            channelsRepo.findOne.mockResolvedValue(null);
            await expect(service.renameChannel(1, 'new-name', 1)).rejects.toThrow(NotFoundException);
        });

        it('throws BadRequestException when requester is not creator', async () => {
            channelsRepo.findOne.mockResolvedValue(mockChannel({ creator: mockUser(2) as User }));
            await expect(service.renameChannel(1, 'new-name', 1)).rejects.toThrow(BadRequestException);
        });

        it('renames and saves channel', async () => {
            const ch = mockChannel({ creator: mockUser(1) as User });
            channelsRepo.findOne.mockResolvedValueOnce(ch).mockResolvedValueOnce(null);
            channelsRepo.save.mockResolvedValue({ ...ch, name: 'new-name' });
            const result = await service.renameChannel(1, 'new name', 1);
            expect(result.name).toBe('new-name');
        });
    });

    describe('findChannelsForUser', () => {
        it('returns empty array for invalid ids', async () => {
            const result = await service.findChannelsForUser(NaN, 1);
            expect(result).toEqual([]);
        });

        it('filters DMs to only member channels', async () => {
            const dm = mockChannel({ isDM: true, members: [mockUser(2) as User] });
            channelsRepo.find.mockResolvedValue([dm]);
            const result = await service.findChannelsForUser(1, 1);
            expect(result).toHaveLength(0);
        });
    });
});
