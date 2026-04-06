import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class UserCrudService {
    private users = [
        { id: 1, email: 'test@example.com', name: 'Test User' },
    ];

    async findUser(id: number) {
        const user = this.users.find((u) => u.id === id);

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user;
    }

    async createUser(data: { email: string; name: string }) {
        const newUser = {
            id: Date.now(),
            ...data,
        };

        this.users.push(newUser);
        return newUser;
    }

    async updateUser(id: number, data: Partial<{ email: string; name: string }>) {
        const user = await this.findUser(id);

        Object.assign(user, data);
        return user;
    }

    async deleteUser(id: number) {
        const index = this.users.findIndex((u) => u.id === id);

        if (index === -1) {
            throw new NotFoundException('User not found');
        }

        this.users.splice(index, 1);

        return { deleted: true };
    }
}