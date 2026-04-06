import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ChannelDmService } from './channel-dm.service';
import { Channel } from '../entities/channel.entity';
import { User } from '../../users/entities/user.entity';

const mockUser = (id = 1): Partial<User> => ({ id, name: `User${id}`, email: `u${id}@x.com` });
const mockDmChannel = (members: Partial<User>[]): Channel => ({
    id: 10, name: 'dm-1-2', isPrivate: true, isDM: true,
    workspace_id: 1, creator: mockUser(1) as User, members: members as User[],
    messages: [], created_at: new Date(), updated_at: new Date(),
} as Channel);

describe('ChannelDmService', () => {
    let service: ChannelDmService;
    let channelsRepo: any;
    let usersRepo: any;

    beforeEach(async () => {
        channelsRepo = { find: jest.fn(), create: jest.fn(), save: jest.fn() };
        usersRepo = { findOne: jest.fn() };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ChannelDmService,
                { provide: getRepositoryToken(Channel), useValue: channelsRepo },
                { provide: getRepositoryToken(User), useValue: usersRepo },
            ],
        }).compile();

        service = module.get<ChannelDmService>(ChannelDmService);
    });

    it('throws BadRequestException for invalid user ids', async () => {
        await expect(service.createOrGetDirectMessage(NaN, 2, 1)).rejects.toThrow(BadRequestException);
    });

    it('throws BadRequestException when DM with self', async () => {
        await expect(service.createOrGetDirectMessage(1, 1, 1)).rejects.toThrow(BadRequestException);
    });

    it('throws NotFoundException when user not found', async () => {
        usersRepo.findOne.mockResolvedValue(null);
        await expect(service.createOrGetDirectMessage(1, 2, 1)).rejects.toThrow(NotFoundException);
    });

    it('returns existing DM channel', async () => {
        usersRepo.findOne.mockResolvedValue(mockUser(1));
        const existing = mockDmChannel([mockUser(1), mockUser(2)]);
        channelsRepo.find.mockResolvedValue([existing]);

        const result = await service.createOrGetDirectMessage(1, 2, 1);
        expect(result.id).toBe(10);
        expect(channelsRepo.save).not.toHaveBeenCalled();
    });

    it('creates new DM channel when none exists', async () => {
        usersRepo.findOne.mockResolvedValueOnce(mockUser(1)).mockResolvedValueOnce(mockUser(2));
        channelsRepo.find.mockResolvedValue([]);
        const newCh = mockDmChannel([mockUser(1), mockUser(2)]);
        channelsRepo.create.mockReturnValue(newCh);
        channelsRepo.save.mockResolvedValue(newCh);

        const result = await service.createOrGetDirectMessage(1, 2, 1);
        expect(channelsRepo.save).toHaveBeenCalled();
        expect(result.isDM).toBe(true);
    });
});
