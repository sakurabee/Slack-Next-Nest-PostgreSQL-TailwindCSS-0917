import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Workspace } from '../entities/workspace.entity';
import { WorkspaceInvite } from '../entities/workspace-invite.entity';
import { WorkspaceMemberSuspension } from '../entities/workspace-member-suspension.entity';
import { User } from '../../users/entities/user.entity';
import { Channel } from '../../channels/entities/channel.entity';

@Injectable()
export class WorkspaceMemberService {
    constructor(
        @InjectRepository(Workspace) private readonly workspacesRepo: Repository<Workspace>,
        @InjectRepository(WorkspaceInvite) private readonly invitesRepo: Repository<WorkspaceInvite>,
        @InjectRepository(WorkspaceMemberSuspension) private readonly suspensionsRepo: Repository<WorkspaceMemberSuspension>,
        @InjectRepository(User) private readonly usersRepo: Repository<User>,
        @InjectRepository(Channel) private readonly channelsRepo: Repository<Channel>,
    ) { }

    async addMember(workspaceId: number, userId: number) {
        const workspace = await this.workspacesRepo.findOne({ where: { id: workspaceId }, relations: { members: true } });
        if (!workspace) throw new NotFoundException('Workspace not found');
        const user = await this.usersRepo.findOne({ where: { id: userId } });
        if (!user) throw new NotFoundException('User not found');
        if (!workspace.members.some((m) => m.id === userId)) { workspace.members.push(user); await this.workspacesRepo.save(workspace); }
        return workspace;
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
        return { members: workspace.members, suspensionMap: new Map(active.map((s) => [s.user_id, s])), creatorId: workspace.creator_id };
    }

    async inviteMembers(workspaceId: number, emails: string[]) {
        const workspace = await this.workspacesRepo.findOne({ where: { id: workspaceId }, relations: { members: true } });
        if (!workspace) throw new NotFoundException('Workspace not found');
        for (const email of emails) {
            const trimmed = email.trim().toLowerCase();
            if (!trimmed) continue;
            if (!await this.invitesRepo.findOne({ where: { workspace_id: workspaceId, email: trimmed } })) {
                await this.invitesRepo.save(this.invitesRepo.create({ workspace_id: workspaceId, email: trimmed }));
            }
            const user = await this.usersRepo.findOne({ where: { email: trimmed } });
            if (user && !workspace.members.some((m) => m.id === user.id)) {
                workspace.members.push(user);
                await this.addUserToGeneralChannel(workspaceId, user);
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
            await this.addUserToGeneralChannel(workspace.id, user);
        }
    }

    private async addUserToGeneralChannel(workspaceId: number, user: User) {
        const general = await this.channelsRepo.findOne({ where: { workspace_id: workspaceId, name: 'general' }, relations: { members: true } });
        if (general && !general.members.some((m) => m.id === user.id)) { general.members.push(user); await this.channelsRepo.save(general); }
    }

    async isEmailInvited(workspaceId: number, email: string): Promise<boolean> {
        return !!(await this.invitesRepo.findOne({ where: { workspace_id: workspaceId, email: email.trim().toLowerCase() } }));
    }
}
