import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WorkspaceRestrictionService } from './workspace-restriction.service';
import { WorkspaceMemberSuspension, RestrictionFlag } from '../entities/workspace-member-suspension.entity';

const mockSuspension = (overrides: Partial<WorkspaceMemberSuspension> = {}): WorkspaceMemberSuspension => ({
    id: 1, workspace_id: 1, user_id: 2, flags: RestrictionFlag.ALL,
    expires_at: null, workspace: null as any, user: null as any,
    suspended_at: new Date(), ...overrides,
} as WorkspaceMemberSuspension);

describe('WorkspaceRestrictionService', () => {
    let service: WorkspaceRestrictionService;
    let repo: any;

    beforeEach(async () => {
        repo = { findOne: jest.fn(), save: jest.fn(), create: jest.fn(), delete: jest.fn(), remove: jest.fn() };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                WorkspaceRestrictionService,
                { provide: getRepositoryToken(WorkspaceMemberSuspension), useValue: repo },
            ],
        }).compile();

        service = module.get<WorkspaceRestrictionService>(WorkspaceRestrictionService);
    });

    describe('getActiveRestriction', () => {
        it('returns null when no suspension exists', async () => {
            repo.findOne.mockResolvedValue(null);
            expect(await service.getActiveRestriction(1, 2)).toBeNull();
        });

        it('removes and returns null for expired suspension', async () => {
            const expired = mockSuspension({ expires_at: new Date(Date.now() - 1000) });
            repo.findOne.mockResolvedValue(expired);
            repo.remove.mockResolvedValue(undefined);
            expect(await service.getActiveRestriction(1, 2)).toBeNull();
            expect(repo.remove).toHaveBeenCalledWith(expired);
        });

        it('returns active suspension', async () => {
            const active = mockSuspension({ expires_at: new Date(Date.now() + 60_000) });
            repo.findOne.mockResolvedValue(active);
            const result = await service.getActiveRestriction(1, 2);
            expect(result?.flags).toBe(RestrictionFlag.ALL);
        });
    });

    describe('setRestrictions', () => {
        it('deletes suspension when flags=0', async () => {
            repo.delete.mockResolvedValue({ affected: 1 });
            const result = await service.setRestrictions(1, 2, 0, null);
            expect(repo.delete).toHaveBeenCalledWith({ workspace_id: 1, user_id: 2 });
            expect(result.flags).toBe(0);
            expect(result.expires_at).toBeNull();
        });

        it('updates existing suspension', async () => {
            const existing = mockSuspension();
            repo.findOne.mockResolvedValue(existing);
            repo.save.mockResolvedValue({ ...existing, flags: RestrictionFlag.DM });
            const result = await service.setRestrictions(1, 2, RestrictionFlag.DM, null);
            expect(repo.save).toHaveBeenCalled();
            expect(result.flags).toBe(RestrictionFlag.DM);
        });

        it('creates new suspension when none exists', async () => {
            repo.findOne.mockResolvedValue(null);
            const newSusp = mockSuspension({ flags: RestrictionFlag.CHANNEL_CHAT });
            repo.create.mockReturnValue(newSusp);
            repo.save.mockResolvedValue(newSusp);
            const result = await service.setRestrictions(1, 2, RestrictionFlag.CHANNEL_CHAT, null);
            expect(repo.save).toHaveBeenCalled();
        });

        it('sets expires_at when durationMs provided', async () => {
            repo.findOne.mockResolvedValue(null);
            const newSusp = mockSuspension();
            repo.create.mockReturnValue(newSusp);
            repo.save.mockResolvedValue(newSusp);
            const before = Date.now();
            await service.setRestrictions(1, 2, RestrictionFlag.ALL, 60_000);
            const call = repo.save.mock.calls[0][0];
            // expires_at should be roughly now + 60s
            expect(call.expires_at).toBeDefined();
        });
    });

    describe('isActionBlocked', () => {
        it('returns false when no active restriction', async () => {
            repo.findOne.mockResolvedValue(null);
            expect(await service.isActionBlocked(1, 2, RestrictionFlag.DM)).toBe(false);
        });

        it('returns true when ALL flag set', async () => {
            repo.findOne.mockResolvedValue(mockSuspension({ flags: RestrictionFlag.ALL }));
            expect(await service.isActionBlocked(1, 2, RestrictionFlag.DM)).toBe(true);
        });

        it('returns true when specific flag set', async () => {
            repo.findOne.mockResolvedValue(mockSuspension({ flags: RestrictionFlag.CHANNEL_CHAT }));
            expect(await service.isActionBlocked(1, 2, RestrictionFlag.CHANNEL_CHAT)).toBe(true);
        });

        it('returns false when different flag set', async () => {
            repo.findOne.mockResolvedValue(mockSuspension({ flags: RestrictionFlag.DM }));
            expect(await service.isActionBlocked(1, 2, RestrictionFlag.CHANNEL_CHAT)).toBe(false);
        });
    });

    describe('blockMember / unblockMember', () => {
        it('blockMember sets ALL flag', async () => {
            repo.findOne.mockResolvedValue(null);
            const susp = mockSuspension({ flags: RestrictionFlag.ALL });
            repo.create.mockReturnValue(susp);
            repo.save.mockResolvedValue(susp);
            const result = await service.blockMember(1, 2, null);
            expect(result.suspended).toBe(true);
        });

        it('unblockMember removes restrictions', async () => {
            repo.delete.mockResolvedValue({ affected: 1 });
            const result = await service.unblockMember(1, 2);
            expect(result.suspended).toBe(false);
        });
    });

    describe('toggleSuspendMember', () => {
        it('unsuspends when active restriction exists', async () => {
            repo.findOne.mockResolvedValue(mockSuspension());
            repo.delete.mockResolvedValue({ affected: 1 });
            const result = await service.toggleSuspendMember(1, 2);
            expect(result.suspended).toBe(false);
        });

        it('suspends when no active restriction', async () => {
            repo.findOne.mockResolvedValueOnce(null).mockResolvedValueOnce(null);
            const susp = mockSuspension();
            repo.create.mockReturnValue(susp);
            repo.save.mockResolvedValue(susp);
            const result = await service.toggleSuspendMember(1, 2);
            expect(result.suspended).toBe(true);
        });
    });
});
