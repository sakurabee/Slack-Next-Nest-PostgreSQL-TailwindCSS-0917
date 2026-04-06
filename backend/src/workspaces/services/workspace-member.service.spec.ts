import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { WorkspaceMemberService } from './workspace-member.service';
import { Workspace } from '../entities/workspace.entity';
import { WorkspaceInvite } from '../entities/workspace-invite.entity';
import { WorkspaceMemberSuspension } from '../entities/workspace-member-suspension.entity';
import { User } from '../../users/entities/user.entity';
import { Channel } from '../../channels/entities/channel.entity';

const mockUser = (id = 1): Partial<User> => ({ id, name: `User${id}`, email: `u${id}@x.com` });
const mockWorkspace = (members: Partial<User>[] = []): Workspace => ({
    id: 1, name: 'WS', avatar: null, creator_id: 1,
    creator: mockUser() as User, members: members as User[],
    channels: [], invites: [], suspensions: [],
    created_at: new Date(), updated_at: new Date(),
} as Workspace);

describe('WorkspaceMemberService', () => {
    let service: WorkspaceMemberService;
    let workspacesRepo: any;
    let invitesRepo: any;
    let suspensionsRepo: any;
    let usersRepo: any;
    let channelsRepo: any;

    beforeEach(async () => {
        workspacesRepo = { findOne: jest.fn(), save: jest.fn() };
        invitesRepo = { findOne: jest.fn(), find: jest.fn(), save: jest.fn(), create: jest.fn(), delete: jest.fn() };
        suspensionsRepo = { find: jest.fn(), remove: jest.fn(), delete: jest.fn() };
        usersRepo = { findOne: jest.fn() };
        channelsRepo = { findOne: jest.fn(), save: jest.fn() };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                WorkspaceMemberService,
                { provide: getRepositoryToken(Workspace), useValue: workspacesRepo },
                { provide: getRepositoryToken(WorkspaceInvite), useValue: invitesRepo },
                { provide: getRepositoryToken(WorkspaceMemberSuspension), useValue: suspensionsRepo },
                { provide: getRepositoryToken(User), useValue: usersRepo },
                { provide: getRepositoryToken(Channel), useValue: channelsRepo },
            ],
        }).compile();

        service = module.get<WorkspaceMemberService>(WorkspaceMemberService);
    });

    describe('addMember', () => {
        it('throws NotFoundException when workspace not found', async () => {
            workspacesRepo.findOne.mockResolvedValue(null);
            await expect(service.addMember(1, 2)).rejects.toThrow(NotFoundException);
        });

        it('throws NotFoundException when user not found', async () => {
            workspacesRepo.findOne.mockResolvedValue(mockWorkspace());
            usersRepo.findOne.mockResolvedValue(null);
            await expect(service.addMember(1, 2)).rejects.toThrow(NotFoundException);
        });

        it('does not duplicate existing member', async () => {
            workspacesRepo.findOne.mockResolvedValue(mockWorkspace([mockUser(2)]));
            usersRepo.findOne.mockResolvedValue(mockUser(2));
            await service.addMember(1, 2);
            expect(workspacesRepo.save).not.toHaveBeenCalled();
        });

        it('adds new member and saves', async () => {
            workspacesRepo.findOne.mockResolvedValue(mockWorkspace([]));
            usersRepo.findOne.mockResolvedValue(mockUser(2));
            workspacesRepo.save.mockResolvedValue(mockWorkspace([mockUser(2)]));
            await service.addMember(1, 2);
            expect(workspacesRepo.save).toHaveBeenCalled();
        });
    });

    describe('removeMember', () => {
        it('throws NotFoundException when workspace not found', async () => {
            workspacesRepo.findOne.mockResolvedValue(null);
            await expect(service.removeMember(1, 2)).rejects.toThrow(NotFoundException);
        });

        it('removes member and cleans up suspension and invite', async () => {
            workspacesRepo.findOne.mockResolvedValue(mockWorkspace([mockUser(1), mockUser(2)]));
            usersRepo.findOne.mockResolvedValue(mockUser(2));
            workspacesRepo.save.mockResolvedValue(mockWorkspace([mockUser(1)]));
            suspensionsRepo.delete.mockResolvedValue({ affected: 0 });
            invitesRepo.delete.mockResolvedValue({ affected: 0 });

            const result = await service.removeMember(1, 2);
            expect(workspacesRepo.save).toHaveBeenCalled();
            expect(result.ok).toBe(true);
        });
    });

    describe('getMembersWithStatus', () => {
        it('throws NotFoundException when workspace not found', async () => {
            workspacesRepo.findOne.mockResolvedValue(null);
            await expect(service.getMembersWithStatus(1)).rejects.toThrow(NotFoundException);
        });

        it('returns members and suspensionMap', async () => {
            workspacesRepo.findOne.mockResolvedValue(mockWorkspace([mockUser(1)]));
            suspensionsRepo.find.mockResolvedValue([]);
            suspensionsRepo.remove.mockResolvedValue(undefined);

            const result = await service.getMembersWithStatus(1);
            expect(result.members).toHaveLength(1);
            expect(result.suspensionMap.size).toBe(0);
            expect(result.creatorId).toBe(1);
        });
    });

    describe('isEmailInvited', () => {
        it('returns true when invite exists', async () => {
            invitesRepo.findOne.mockResolvedValue({ id: 1 });
            expect(await service.isEmailInvited(1, 'test@x.com')).toBe(true);
        });

        it('returns false when no invite', async () => {
            invitesRepo.findOne.mockResolvedValue(null);
            expect(await service.isEmailInvited(1, 'test@x.com')).toBe(false);
        });
    });
});
