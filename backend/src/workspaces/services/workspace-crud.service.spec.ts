import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { WorkspaceCrudService } from './workspace-crud.service';
import { Workspace } from '../entities/workspace.entity';
import { WorkspaceInvite } from '../entities/workspace-invite.entity';
import { WorkspaceMemberSuspension } from '../entities/workspace-member-suspension.entity';
import { User } from '../../users/entities/user.entity';
import { Channel } from '../../channels/entities/channel.entity';

const mockUser = (id = 1): Partial<User> => ({ id, name: `User${id}`, email: `u${id}@x.com` });
const mockWorkspace = (overrides: any = {}): Workspace => ({
    id: 1, name: 'My WS', avatar: null, creator_id: 1,
    creator: mockUser() as User, members: [mockUser() as User],
    channels: [], invites: [], suspensions: [],
    created_at: new Date(), updated_at: new Date(), ...overrides,
} as Workspace);

describe('WorkspaceCrudService', () => {
    let service: WorkspaceCrudService;
    let workspacesRepo: any;
    let invitesRepo: any;
    let suspensionsRepo: any;
    let usersRepo: any;
    let channelsRepo: any;

    beforeEach(async () => {
        workspacesRepo = { findOne: jest.fn(), find: jest.fn(), create: jest.fn(), save: jest.fn(), remove: jest.fn(), createQueryBuilder: jest.fn() };
        invitesRepo = { delete: jest.fn() };
        suspensionsRepo = { delete: jest.fn() };
        usersRepo = { findOne: jest.fn(), update: jest.fn() };
        channelsRepo = { create: jest.fn(), save: jest.fn(), find: jest.fn(), delete: jest.fn() };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                WorkspaceCrudService,
                { provide: getRepositoryToken(Workspace), useValue: workspacesRepo },
                { provide: getRepositoryToken(WorkspaceInvite), useValue: invitesRepo },
                { provide: getRepositoryToken(WorkspaceMemberSuspension), useValue: suspensionsRepo },
                { provide: getRepositoryToken(User), useValue: usersRepo },
                { provide: getRepositoryToken(Channel), useValue: channelsRepo },
            ],
        }).compile();

        service = module.get<WorkspaceCrudService>(WorkspaceCrudService);
    });

    describe('create', () => {
        it('throws NotFoundException when creator not found', async () => {
            usersRepo.findOne.mockResolvedValue(null);
            await expect(service.create({ name: 'WS' }, 1)).rejects.toThrow(NotFoundException);
        });

        it('creates workspace and general channel', async () => {
            usersRepo.findOne.mockResolvedValue(mockUser());
            const ws = mockWorkspace();
            workspacesRepo.create.mockReturnValue(ws);
            workspacesRepo.save.mockResolvedValue(ws);
            const ch = { id: 1, name: 'general' };
            channelsRepo.create.mockReturnValue(ch);
            channelsRepo.save.mockResolvedValue(ch);

            const result = await service.create({ name: 'My WS' }, 1);
            expect(workspacesRepo.save).toHaveBeenCalled();
            expect(channelsRepo.save).toHaveBeenCalled();
            expect(result.name).toBe('My WS');
        });
    });

    describe('findOne', () => {
        it('returns workspace with relations', async () => {
            workspacesRepo.findOne.mockResolvedValue(mockWorkspace());
            const result = await service.findOne(1);
            expect(result?.id).toBe(1);
        });
    });

    describe('updateWorkspace', () => {
        it('throws NotFoundException when workspace not found', async () => {
            workspacesRepo.findOne.mockResolvedValue(null);
            await expect(service.updateWorkspace(99, 1, 'New Name')).rejects.toThrow(NotFoundException);
        });

        it('updates name and saves', async () => {
            const ws = mockWorkspace();
            workspacesRepo.findOne.mockResolvedValue(ws);
            workspacesRepo.save.mockResolvedValue({ ...ws, name: 'New Name' });
            const result = await service.updateWorkspace(1, 1, 'New Name');
            expect(result.name).toBe('New Name');
        });

        it('updates avatar when provided', async () => {
            const ws = mockWorkspace();
            workspacesRepo.findOne.mockResolvedValue(ws);
            workspacesRepo.save.mockResolvedValue({ ...ws, avatar: '/img/new.png' });
            const result = await service.updateWorkspace(1, 1, undefined, '/img/new.png');
            expect(result.avatar).toBe('/img/new.png');
        });
    });

    describe('deleteWorkspace', () => {
        it('throws NotFoundException when workspace not found', async () => {
            workspacesRepo.findOne.mockResolvedValue(null);
            await expect(service.deleteWorkspace(99)).rejects.toThrow(NotFoundException);
        });

        it('deletes all related data and workspace', async () => {
            workspacesRepo.findOne.mockResolvedValue(mockWorkspace());
            channelsRepo.delete.mockResolvedValue({ affected: 1 });
            invitesRepo.delete.mockResolvedValue({ affected: 0 });
            suspensionsRepo.delete.mockResolvedValue({ affected: 0 });
            workspacesRepo.remove.mockResolvedValue(undefined);

            const result = await service.deleteWorkspace(1);
            expect(channelsRepo.delete).toHaveBeenCalledWith({ workspace_id: 1 });
            expect(workspacesRepo.remove).toHaveBeenCalled();
            expect(result.ok).toBe(true);
        });
    });

    describe('updateCreatorProfile', () => {
        it('throws NotFoundException when workspace not found', async () => {
            workspacesRepo.findOne.mockResolvedValue(null);
            await expect(service.updateCreatorProfile(99, 1, 'Name')).rejects.toThrow(NotFoundException);
        });

        it('updates display_name when provided', async () => {
            workspacesRepo.findOne.mockResolvedValueOnce(mockWorkspace()).mockResolvedValueOnce(mockWorkspace());
            usersRepo.update.mockResolvedValue({ affected: 1 });
            await service.updateCreatorProfile(1, 1, 'New Name');
            expect(usersRepo.update).toHaveBeenCalledWith(1, { display_name: 'New Name' });
        });
    });
});
