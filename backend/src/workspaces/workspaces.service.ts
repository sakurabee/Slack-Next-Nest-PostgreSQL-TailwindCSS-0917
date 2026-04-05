import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Workspace } from './entities/workspace.entity';
import { WorkspaceInvite } from './entities/workspace-invite.entity';
import { WorkspaceMemberSuspension, RestrictionFlag, isActionBlocked } from './entities/workspace-member-suspension.entity';
import { User } from '../users/entities/user.entity';
import { Channel } from '../channels/entities/channel.entity';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';

@Injectable()
export class WorkspacesService {
    constructor(
        @InjectRepository(Workspace)
        private readonly workspacesRepo: Repository<Workspace>,
        @InjectRepository(WorkspaceInvite)
        private readonly invitesRepo: Repository<WorkspaceInvite>,
        @InjectRepository(WorkspaceMemberSuspension)
        private readonly suspensionsRepo: Repository<WorkspaceMemberSuspension>,
        @InjectRepository(User)
        private readonly usersRepo: Repository<User>,
        @InjectRepository(Channel)
        private readonly channelsRepo: Repository<Channel>,
    ) { }

    async create(dto: CreateWorkspaceDto, creatorId: number) {
        const creator = await this.usersRepo.findOne({ where: { id: creatorId } });
        if (!creator) throw new NotFoundException('User not found');
        const workspace = this.workspacesRepo.create({
            name: dto.name,
            avatar: dto.avatar ?? null,
            creator_id: creatorId,
            creator,
            members: [creator],
        });
        const saved = await this.workspacesRepo.save(workspace);
        const general = this.channelsRepo.create({
            name: 'general',
            isPrivate: false,
            isDM: false,
            creator,
            workspace_id: saved.id,
            members: [creator],
        });
        await this.channelsRepo.save(general);
        return saved;
    }

    async updateCreatorProfile(workspaceId: number, creatorId: number, displayName: string, avatarUrl?: string | null) {
        const workspace = await this.workspacesRepo.findOne({ where: { id: workspaceId } });
        if (!workspace) throw new NotFoundException('Workspace not found');
        const update: Partial<User> = {};
        if (displayName && displayName.trim()) update.display_name = displayName;
        if (avatarUrl !== undefined) update.avatar = avatarUrl;
        if (Object.keys(update).length > 0) await this.usersRepo.update(creatorId, update);
        return this.workspacesRepo.findOne({ where: { id: workspaceId }, relations: { members: true, creator: true } });
    }

    async inviteMembers(workspaceId: number, emails: string[]) {
        const workspace = await this.workspacesRepo.findOne({ where: { id: workspaceId }, relations: { members: true } });
        if (!workspace) throw new NotFoundException('Workspace not found');
        for (const email of emails) {
            const trimmed = email.trim().toLowerCase();
            if (!trimmed) continue;
            const existingInvite = await this.invitesRepo.findOne({ where: { workspace_id: workspaceId, email: trimmed } });
            if (!existingInvite) {
                await this.invitesRepo.save(this.invitesRepo.create({ workspace_id: workspaceId, email: trimmed }));
            }
            const user = await this.usersRepo.findOne({ where: { email: trimmed } });
            if (user && !workspace.members.some((m) => m.id === user.id)) {
                workspace.members.push(user);
                const generalChannel = await this.channelsRepo.findOne({ where: { workspace_id: workspaceId, name: 'general' }, relations: { members: true } });
                if (generalChannel && !generalChannel.members.some((m) => m.id === user.id)) {
                    generalChannel.members.push(user);
                    await this.channelsRepo.save(generalChannel);
                }
            }
        }
        return this.workspacesRepo.save(workspace);
    }

    async processInvitesForNewUser(userId: number, email: string) {
        const invites = await this.invitesRepo.find({ where: { email: email.toLowerCase() } });
        const user = await this.usersRepo.findOne({ where: { id: userId } });
        if (!user) return;
        for (const invite of invites) {
            const workspace = await this.workspacesRepo.findOne({ where: { id: invite.workspace_id }, relations: { members: true } });
            if (!workspace || workspace.members.some((m) => m.id === userId)) continue;
            workspace.members.push(user);
            await this.workspacesRepo.save(workspace);
            const generalChannel = await this.channelsRepo.findOne({ where: { workspace_id: workspace.id, name: 'general' }, relations: { members: true } });
            if (generalChannel && !generalChannel.members.some((m) => m.id === userId)) {
                generalChannel.members.push(user);
                await this.channelsRepo.save(generalChannel);
            }
        }
    }

    async findByEmail(email: string) {
        const user = await this.usersRepo.findOne({ where: { email } });
        if (!user) return [];
        const memberRows = await this.workspacesRepo.createQueryBuilder('w').innerJoin('w.members', 'u', 'u.id = :uid', { uid: user.id }).select('w.id', 'id').getRawMany();
        const ids: number[] = memberRows.map((r) => Number(r.id));
        if (ids.length === 0) return [];
        return this.workspacesRepo.createQueryBuilder('w').whereInIds(ids).leftJoinAndSelect('w.members', 'member').leftJoinAndSelect('w.creator', 'creator').getMany();
    }

    async isEmailInvited(workspaceId: number, email: string): Promise<boolean> {
        const trimmed = email.trim().toLowerCase();
        return !!(await this.invitesRepo.findOne({ where: { workspace_id: workspaceId, email: trimmed } }));
    }

    async findOne(id: number) {
        return this.workspacesRepo.findOne({ where: { id }, relations: { members: true, creator: true } });
    }

    async findAll() {
        return this.workspacesRepo.find({ relations: { members: true, creator: true } });
    }

    async addMember(workspaceId: number, userId: number) {
        const workspace = await this.workspacesRepo.findOne({ where: { id: workspaceId }, relations: { members: true } });
        if (!workspace) throw new NotFoundException('Workspace not found');
        const user = await this.usersRepo.findOne({ where: { id: userId } });
        if (!user) throw new NotFoundException('User not found');
        if (!workspace.members.some((m) => m.id === userId)) {
            workspace.members.push(user);
            await this.workspacesRepo.save(workspace);
        }
        return workspace;
    }

    async getChannels(workspaceId: number) {
        return this.channelsRepo.find({ where: { workspace_id: workspaceId, isDM: false }, relations: { members: true, creator: true }, order: { created_at: 'ASC' } });
    }

    async getMembers(workspaceId: number) {
        const workspace = await this.workspacesRepo.findOne({ where: { id: workspaceId }, relations: { members: true } });
        if (!workspace) throw new NotFoundException('Workspace not found');
        return workspace.members;
    }

    async getMembersWithStatus(workspaceId: number) {
        const workspace = await this.workspacesRepo.findOne({ where: { id: workspaceId }, relations: { members: true, creator: true } });
        if (!workspace) throw new NotFoundException('Workspace not found');
        const now = new Date();
        const suspensions = await this.suspensionsRepo.find({ where: { workspace_id: workspaceId } });
        const expired = suspensions.filter((s) => s.expires_at !== null && s.expires_at <= now);
        if (expired.length > 0) await this.suspensionsRepo.remove(expired);
        const active = suspensions.filter((s) => s.expires_at === null || s.expires_at > now);
        const suspensionMap = new Map(active.map((s) => [s.user_id, s]));
        return { members: workspace.members, suspensionMap, creatorId: workspace.creator_id };
    }

    async updateWorkspace(workspaceId: number, _requesterId: number, name?: string, avatarUrl?: string | null) {
        const workspace = await this.workspacesRepo.findOne({ where: { id: workspaceId } });
        if (!workspace) throw new NotFoundException('Workspace not found');
        if (name && name.trim()) workspace.name = name.trim();
        if (avatarUrl !== undefined) workspace.avatar = avatarUrl;
        return this.workspacesRepo.save(workspace);
    }

    async deleteWorkspace(workspaceId: number) {
        const workspace = await this.workspacesRepo.findOne({ where: { id: workspaceId }, relations: { members: true } });
        if (!workspace) throw new NotFoundException('Workspace not found');
        await this.channelsRepo.delete({ workspace_id: workspaceId });
        await this.invitesRepo.delete({ workspace_id: workspaceId });
        await this.suspensionsRepo.delete({ workspace_id: workspaceId });
        await this.workspacesRepo.remove(workspace);
        return { ok: true };
    }

    async removeMember(workspaceId: number, targetUserId: number) {
        const workspace = await this.workspacesRepo.findOne({ where: { id: workspaceId }, relations: { members: true } });
        if (!workspace) throw new NotFoundException('Workspace not found');
        const user = await this.usersRepo.findOne({ where: { id: targetUserId } });
        workspace.members = workspace.members.filter((m) => m.id !== targetUserId);
        await this.workspacesRepo.save(workspace);
        await this.suspensionsRepo.delete({ workspace_id: workspaceId, user_id: targetUserId });
        if (user?.email) await this.invitesRepo.delete({ workspace_id: workspaceId, email: user.email.toLowerCase() });
        return { ok: true };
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
