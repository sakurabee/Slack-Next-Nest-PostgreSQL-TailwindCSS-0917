import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Workspace } from './entities/workspace.entity';
import { User } from '../users/entities/user.entity';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';

@Injectable()
export class WorkspacesService {
    constructor(
        @InjectRepository(Workspace)
        private readonly workspacesRepo: Repository<Workspace>,
        @InjectRepository(User)
        private readonly usersRepo: Repository<User>,
    ) { }

    async create(dto: CreateWorkspaceDto, creatorId: number) {
        const creator = await this.usersRepo.findOne({
            where: { id: creatorId },
        });
        if (!creator) throw new NotFoundException('User not found');

        const workspace = this.workspacesRepo.create({
            name: dto.name,
            avatar: dto.avatar ?? null,
            members: [creator],
        });

        return this.workspacesRepo.save(workspace);
    }

    /** Return workspaces the given email is subscribed to, with members. */
    async findByEmail(email: string) {
        const user = await this.usersRepo.findOne({ where: { email } });
        if (!user) return [];

        const workspaces = await this.workspacesRepo
            .createQueryBuilder('w')
            .innerJoin('w.members', 'u', 'u.id = :uid', { uid: user.id })
            .leftJoinAndSelect('w.members', 'member')
            .getMany();

        return workspaces;
    }

    async findAll() {
        return this.workspacesRepo.find({ relations: { members: true } });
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
}
