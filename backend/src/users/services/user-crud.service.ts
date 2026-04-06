import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Not, Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { UpdateUserDto } from '../dto/update-user.dto';

function toPublicUser(user: User) {
    return {
        id: user.id, name: user.name, display_name: user.display_name, email: user.email,
        avatar: user.avatar, status: user.status, title: user.title,
        name_pronunciation: user.name_pronunciation, timezone: user.timezone,
        is_admin: user.is_admin, created_at: user.createdAt, updated_at: user.updatedAt,
    };
}

@Injectable()
export class UserCrudService {
    constructor(
        @InjectRepository(User) private readonly usersRepository: Repository<User>,
    ) { }

    findAll() {
        return this.usersRepository.find().then((users) => users.map(toPublicUser));
    }

    async listPeersForChat(requesterId: number) {
        const rows = await this.usersRepository.find({
            where: { id: Not(requesterId) },
            order: { id: 'ASC' },
            select: { id: true, name: true, email: true, display_name: true, avatar: true, status: true },
        });
        return {
            ok: true as const,
            members: rows.map((m) => ({ id: m.id, name: m.name, email: m.email, display_name: m.display_name, avatar: m.avatar, status: m.status ?? 'online' })),
        };
    }

    async findOne(id: string) {
        const user = await this.usersRepository.findOne({ where: { id: Number(id) } });
        return user ? toPublicUser(user) : null;
    }

    async update(id: string, updateUserDto: UpdateUserDto, avatarFile?: { filename?: string } | null) {
        const updatePayload: any = { ...updateUserDto };
        if (updatePayload.password) updatePayload.password = await bcrypt.hash(updatePayload.password, 10);
        delete updatePayload.confirm;
        if (avatarFile?.filename) updatePayload.avatar = `/image/avatar/${avatarFile.filename}`;
        await this.usersRepository.update(Number(id), updatePayload);
        const user = await this.usersRepository.findOne({ where: { id: Number(id) } });
        return user ? toPublicUser(user) : null;
    }

    async remove(id: string) {
        await this.usersRepository.delete(Number(id));
        return { deleted: true };
    }

    async updateStatus(userId: number, status: string): Promise<void> {
        await this.usersRepository.update(userId, { status });
    }
}
