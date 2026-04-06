import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkspaceMemberSuspension, RestrictionFlag, isActionBlocked } from '../entities/workspace-member-suspension.entity';

@Injectable()
export class WorkspaceRestrictionService {
    constructor(
        @InjectRepository(WorkspaceMemberSuspension)
        private readonly suspensionsRepo: Repository<WorkspaceMemberSuspension>,
    ) { }

    async getActiveRestriction(workspaceId: number, userId: number): Promise<WorkspaceMemberSuspension | null> {
        const existing = await this.suspensionsRepo.findOne({ where: { workspace_id: workspaceId, user_id: userId } });
        if (!existing) return null;
        if (existing.expires_at !== null && existing.expires_at <= new Date()) {
            await this.suspensionsRepo.remove(existing);
            return null;
        }
        return existing;
    }

    async isActionBlocked(workspaceId: number, userId: number, flag: RestrictionFlag): Promise<boolean> {
        const rec = await this.getActiveRestriction(workspaceId, userId);
        if (!rec) return false;
        return isActionBlocked(rec.flags, flag);
    }

    async setRestrictions(workspaceId: number, targetUserId: number, flags: number, durationMs: number | null): Promise<{ flags: number; expires_at: Date | null }> {
        if (flags === 0) {
            await this.suspensionsRepo.delete({ workspace_id: workspaceId, user_id: targetUserId });
            return { flags: 0, expires_at: null };
        }
        const expires_at = durationMs != null ? new Date(Date.now() + durationMs) : null;
        const existing = await this.suspensionsRepo.findOne({ where: { workspace_id: workspaceId, user_id: targetUserId } });
        if (existing) {
            existing.flags = flags;
            existing.expires_at = expires_at;
            existing.suspended_at = new Date();
            await this.suspensionsRepo.save(existing);
        } else {
            await this.suspensionsRepo.save(this.suspensionsRepo.create({ workspace_id: workspaceId, user_id: targetUserId, flags, expires_at }));
        }
        return { flags, expires_at };
    }

    async blockMember(workspaceId: number, targetUserId: number, durationMs: number | null) {
        const result = await this.setRestrictions(workspaceId, targetUserId, RestrictionFlag.ALL, durationMs);
        return { suspended: true, expires_at: result.expires_at };
    }

    async unblockMember(workspaceId: number, targetUserId: number) {
        await this.setRestrictions(workspaceId, targetUserId, 0, null);
        return { suspended: false };
    }

    async isMemberSuspended(workspaceId: number, userId: number): Promise<boolean> {
        return this.isActionBlocked(workspaceId, userId, RestrictionFlag.ALL);
    }

    async toggleSuspendMember(workspaceId: number, targetUserId: number): Promise<{ suspended: boolean }> {
        const rec = await this.getActiveRestriction(workspaceId, targetUserId);
        if (rec) {
            await this.unblockMember(workspaceId, targetUserId);
            return { suspended: false };
        }
        await this.blockMember(workspaceId, targetUserId, null);
        return { suspended: true };
    }
}
