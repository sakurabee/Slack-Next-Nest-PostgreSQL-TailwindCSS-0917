import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Workspace } from './entities/workspace.entity';
import { WorkspaceInvite } from './entities/workspace-invite.entity';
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
        @InjectRepository(User)
        private readonly usersRepo: Repository<User>,
        @InjectRepository(Channel)
        private readonly channelsRepo: Repository<Channel>,
    ) { }

    /**
     * Create a workspace, set creator as admin member, and seed a #general channel.
     */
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

        // Seed a default #general channel for the new workspace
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

    /**
     * Update the creator's display_name (Step 2 — "What's your name?").
     * Also updates avatar if provided.
     */
    async updateCreatorProfile(
        workspaceId: number,
        creatorId: number,
        displayName: string,
        avatarUrl?: string | null,
    ) {
        const workspace = await this.workspacesRepo.findOne({
            where: { id: workspaceId },
        });
        if (!workspace) throw new NotFoundException('Workspace not found');

        const update: Partial<User> = {};
        if (displayName && displayName.trim()) update.display_name = displayName;
        if (avatarUrl !== undefined) update.avatar = avatarUrl;
        if (Object.keys(update).length > 0) {
            await this.usersRepo.update(creatorId, update);
        }

        return this.workspacesRepo.findOne({
            where: { id: workspaceId },
            relations: { members: true, creator: true },
        });
    }

    /**
     * Invite members by email (Step 3).
     * - Stores the email in workspace_invites table (does NOT create stub users).
     * - If the email already belongs to a registered user, add them as a member directly.
     */
    async inviteMembers(workspaceId: number, emails: string[]) {
        const workspace = await this.workspacesRepo.findOne({
            where: { id: workspaceId },
            relations: { members: true },
        });
        if (!workspace) throw new NotFoundException('Workspace not found');

        for (const email of emails) {
            const trimmed = email.trim().toLowerCase();
            if (!trimmed) continue;

            // Store the invite regardless (for post-registration lookup)
            const existingInvite = await this.invitesRepo.findOne({
                where: { workspace_id: workspaceId, email: trimmed },
            });
            if (!existingInvite) {
                const invite = this.invitesRepo.create({
                    workspace_id: workspaceId,
                    email: trimmed,
                });
                await this.invitesRepo.save(invite);
            }

            // If user already registered, add them as a member immediately
            const user = await this.usersRepo.findOne({ where: { email: trimmed } });
            if (user) {
                const alreadyMember = workspace.members.some((m) => m.id === user.id);
                if (!alreadyMember) {
                    workspace.members.push(user);
                    // Also add them to the general channel of this workspace
                    const generalChannel = await this.channelsRepo.findOne({
                        where: { workspace_id: workspaceId, name: 'general' },
                        relations: { members: true },
                    });
                    if (generalChannel) {
                        const inChannel = (generalChannel.members ?? []).some((m) => m.id === user.id);
                        if (!inChannel) {
                            generalChannel.members.push(user);
                            await this.channelsRepo.save(generalChannel);
                        }
                    }
                }
            }
        }

        return this.workspacesRepo.save(workspace);
    }

    /**
     * After a user registers, check all workspace_invites for their email
     * and add them as members to those workspaces.
     */
    async processInvitesForNewUser(userId: number, email: string) {
        const invites = await this.invitesRepo.find({
            where: { email: email.toLowerCase() },
        });

        const user = await this.usersRepo.findOne({ where: { id: userId } });
        if (!user) return;

        for (const invite of invites) {
            const workspace = await this.workspacesRepo.findOne({
                where: { id: invite.workspace_id },
                relations: { members: true },
            });
            if (!workspace) continue;

            const alreadyMember = workspace.members.some((m) => m.id === userId);
            if (!alreadyMember) {
                workspace.members.push(user);
                await this.workspacesRepo.save(workspace);

                // Add to general channel
                const generalChannel = await this.channelsRepo.findOne({
                    where: { workspace_id: workspace.id, name: 'general' },
                    relations: { members: true },
                });
                if (generalChannel) {
                    const inChannel = (generalChannel.members ?? []).some((m) => m.id === userId);
                    if (!inChannel) {
                        generalChannel.members.push(user);
                        await this.channelsRepo.save(generalChannel);
                    }
                }
            }
        }
    }

    /** Return workspaces the given email is subscribed to, with members. */
    async findByEmail(email: string) {
        const user = await this.usersRepo.findOne({ where: { email } });
        if (!user) return [];

        // Get workspace IDs where user is a member
        const memberRows = await this.workspacesRepo
            .createQueryBuilder('w')
            .innerJoin('w.members', 'u', 'u.id = :uid', { uid: user.id })
            .select('w.id', 'id')
            .getRawMany();

        const ids: number[] = memberRows.map((r) => Number(r.id));
        if (ids.length === 0) return [];

        return this.workspacesRepo
            .createQueryBuilder('w')
            .whereInIds(ids)
            .leftJoinAndSelect('w.members', 'member')
            .leftJoinAndSelect('w.creator', 'creator')
            .getMany();
    }

    /** Check if an email is already invited to a workspace */
    async isEmailInvited(workspaceId: number, email: string): Promise<boolean> {
        const trimmed = email.trim().toLowerCase();
        const existing = await this.invitesRepo.findOne({
            where: { workspace_id: workspaceId, email: trimmed },
        });
        return !!existing;
    }

    async findOne(id: number) {
        return this.workspacesRepo.findOne({
            where: { id },
            relations: { members: true, creator: true },
        });
    }

    async findAll() {
        return this.workspacesRepo.find({ relations: { members: true, creator: true } });
    }

    async addMember(workspaceId: number, userId: number) {
        const workspace = await this.workspacesRepo.findOne({
            where: { id: workspaceId },
            relations: { members: true },
        });
        if (!workspace) throw new NotFoundException('Workspace not found');

        const user = await this.usersRepo.findOne({ where: { id: userId } });
        if (!user) throw new NotFoundException('User not found');

        const alreadyMember = workspace.members.some((m) => m.id === userId);
        if (!alreadyMember) {
            workspace.members.push(user);
            await this.workspacesRepo.save(workspace);
        }
        return workspace;
    }

    /** Get channels belonging to a workspace (non-DM only) */
    async getChannels(workspaceId: number) {
        return this.channelsRepo.find({
            where: { workspace_id: workspaceId, isDM: false },
            relations: { members: true, creator: true },
            order: { created_at: 'ASC' },
        });
    }

    /** Get workspace members */
    async getMembers(workspaceId: number) {
        const workspace = await this.workspacesRepo.findOne({
            where: { id: workspaceId },
            relations: { members: true },
        });
        if (!workspace) throw new NotFoundException('Workspace not found');
        return workspace.members;
    }
}
