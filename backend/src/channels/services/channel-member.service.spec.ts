import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ChannelMemberService } from './channel-member.service';
import { Channel } from '../entities/channel.entity';
import { User } from '../../users/entities/user.entity';

const mockUser = (id = 1): Partial<User> => ({ id, name: `User${id}`, email: `u${id}@x.com` });
const mockChannel = (overrides: Partial<Channel> = {}): Channel => ({
    id: 1, name: 'general', isPrivate: false, isDM: false,
    workspace_id: 1, creator: mockUser(1) as User, members: [mockUser(1) as User],
    messages: [], created_at: new Date(), updated_at: new Date(), ...overrides,
} as Channel);

describe('ChannelMemberService', () => {
    let service: ChannelMemberService;
    let channelsRepo: any;
    let usersRepo: any;

    beforeEach(async () => {
        channelsRepo = { findOne: jest.fn(), save: jest.fn() };
        usersRepo = { findOneBy: jest.fn() };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ChannelMemberService,
                { provide: getRepositoryToken(Channel), useValue: channelsRepo },
                { provide: getRepositoryToken(User), useValue: usersRepo },
            ],
        }).compile();

        service = module.get<ChannelMemberService>(ChannelMemberService);
    });

    describe('addMember', () => {
        it('throws NotFoundException when channel not found', async () => {
            channelsRepo.findOne.mockResolvedValue(null);
            await expect(service.addMember(1, 2, 1)).rejects.toThrow(NotFoundException);
        });

        it('throws BadRequestException when requester is not creator', async () => {
            channelsRepo.findOne.mockResolvedValue(mockChannel({ creator: mockUser(2) as User }));
            await expect(service.addMember(1, 3, 1)).rejects.toThrow(BadRequestException);
        });

        it('throws NotFoundException when target user not found', async () => {
            channelsRepo.findOne.mockResolvedValue(mockChannel());
            usersRepo.findOneBy.mockResolvedValue(null);
            await expect(service.addMember(1, 2, 1)).rejects.toThrow(NotFoundException);
        });

        it('returns channel unchanged when user already member', async () => {
            const ch = mockChannel({ members: [mockUser(2) as User] });
            channelsRepo.findOne.mockResolvedValue(ch);
            usersRepo.findOneBy.mockResolvedValue(mockUser(2));
            const result = await service.addMember(1, 2, 1);
            expect(channelsRepo.save).not.toHaveBeenCalled();
            expect(result).toBe(ch);
        });

        it('adds member and saves', async () => {
            const ch = mockChannel({ members: [] });
            channelsRepo.findOne.mockResolvedValue(ch);
            usersRepo.findOneBy.mockResolvedValue(mockUser(2));
            channelsRepo.save.mockResolvedValue({ ...ch, members: [mockUser(2)] });
            const result = await service.addMember(1, 2, 1);
            expect(channelsRepo.save).toHaveBeenCalled();
        });
    });

    describe('removeMember', () => {
        it('throws BadRequestException when trying to remove creator', async () => {
            channelsRepo.findOne.mockResolvedValue(mockChannel({ creator: mockUser(1) as User }));
            await expect(service.removeMember(1, 1, 1)).rejects.toThrow(BadRequestException);
        });

        it('removes member and saves', async () => {
            const ch = mockChannel({ members: [mockUser(1) as User, mockUser(2) as User] });
            channelsRepo.findOne.mockResolvedValue(ch);
            channelsRepo.save.mockResolvedValue({ ...ch, members: [mockUser(1)] });
            await service.removeMember(1, 2, 1);
            expect(channelsRepo.save).toHaveBeenCalled();
        });
    });

    describe('getChannelMembers', () => {
        it('throws NotFoundException when channel not found', async () => {
            channelsRepo.findOne.mockResolvedValue(null);
            await expect(service.getChannelMembers(99)).rejects.toThrow(NotFoundException);
        });

        it('returns mapped members', async () => {
            channelsRepo.findOne.mockResolvedValue(mockChannel({ members: [mockUser(1) as User] }));
            const result = await service.getChannelMembers(1);
            expect(result.members).toHaveLength(1);
            expect(result.creator_id).toBe(1);
        });
    });
});
