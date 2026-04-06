import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Workspace } from '../entities/workspace.entity';
import { WorkspaceInvite } from '../entities/workspace-invite.entity';
import { WorkspaceMemberSuspension } from '../entities/workspace-member-suspension.entity';
import { User } from '../../users/entities/user.entity';
import { Channel } from '../../channels/entities/channel.entity';
import { CreateWorkspaceDto } from '../dto/create-workspace.dto';

@Injectable()
export class WorkspaceCrudService {
    constructor(
        @InjectRepository(Workspace) private readonly workspacesRepo: Repository<Workspace>,
        @InjectRepository(WorkspaceInvite) private readonly invitesRepo: Repository<WorkspaceInvite>,
        @InjectRepository(WorkspaceMemberSuspension) private readonly suspensionsRepo: Repository<WorkspaceMemberSuspension>,
        @InjectRepository(User) private readonly usersRepo: Repository<User>,
        @InjectRepository(Channel) private readonly channelsRepo: Repository<Channel>,
    ) { }

    async create(dto: CreateWorkspaceDto, creatorId: number) {
        const creator = await this.usersRepo.findOne({ where: { id: creatorId } });
        if (!creator) throw new NotFoundException('User not found');
        const workspace = this.workspacesRepo.create({ name: dto.name, avatar: dto.avatar ?? null, creator_id: creatorId, creator, members: [creator] });
        const saved = await this.workspacesRepo.save(workspace);
        const general = this.channelsRepo.create({ name: 'general', isPrivate: false, isDM: false, creator, workspace_id: saved.id, members: [creator] });
        await this.channelsRepo.save(general);
        return saved;
    }

    async findOne(id: number) {
        return this.workspacesRepo.findOne({ where: { id }, relations: { members: true, creator: true } });
    }

    async findAll() {
        return this.workspacesRepo.find({ relations: { members: true, creator: true } });
    }

    async findByEmail(email: string) {
        const user = await this.usersRepo.findOne({ where: { email } });
        if (!user) return [];
        const memberRows = await this.workspacesRepo.createQueryBuilder('w')
            .innerJoin('w.members', 'u', 'u.id = :uid', { uid: user.id }).select('w.id', 'id').getRawMany();
        const ids: number[] = memberRows.map((r) => Number(r.id));
        if (ids.length === 0) return [];
        return this.workspacesRepo.createQueryBuilder('w').whereInIds(ids)
            .leftJoinAndSelect('w.members', 'member').leftJoinAndSelect('w.creator', 'creator').getMany();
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

    async updateCreatorProfile(workspaceId: number, creatorId: number, displayName: string, avatarUrl?: string | null) {
        const workspace = await this.workspacesRepo.findOne({ where: { id: workspaceId } });
        if (!workspace) throw new NotFoundException('Workspace not found');
        const update: Partial<User> = {};
        if (displayName && displayName.trim()) update.display_name = displayName;
        if (avatarUrl !== undefined) update.avatar = avatarUrl;
        if (Object.keys(update).length > 0) await this.usersRepo.update(creatorId, update);
        return this.workspacesRepo.findOne({ where: { id: workspaceId }, relations: { members: true, creator: true } });
    }

    async getChannels(workspaceId: number) {
        return this.channelsRepo.find({ where: { workspace_id: workspaceId, isDM: false }, relations: { members: true, creator: true }, order: { created_at: 'ASC' } });
    }
}
