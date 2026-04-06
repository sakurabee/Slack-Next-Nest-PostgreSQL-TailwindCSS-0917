import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dto/create-user.dto';
import { LoginUserDto } from '../dto/login-user.dto';
import { User } from '../entities/user.entity';
import { WorkspacesService } from '../../workspaces/workspaces.service';

function toPublicUser(user: User) {
    return {
        id: user.id, name: user.name, display_name: user.display_name, email: user.email,
        avatar: user.avatar, status: user.status, title: user.title,
        name_pronunciation: user.name_pronunciation, timezone: user.timezone,
        is_admin: user.is_admin, created_at: user.createdAt, updated_at: user.updatedAt,
    };
}

@Injectable()
export class UserAuthService {
    constructor(
        @InjectRepository(User) private readonly usersRepository: Repository<User>,
        private readonly jwtService: JwtService,
        private readonly workspacesService: WorkspacesService,
    ) { }

    async create(createUserDto: CreateUserDto, avatarFile?: { filename?: string } | null) {
        if (createUserDto.password !== createUserDto.confirm) throw new BadRequestException('Passwords do not match');
        const existing = await this.usersRepository.findOne({ where: { email: createUserDto.email } });
        if (existing) throw new ConflictException('Email already in use');
        const passwordHash = await bcrypt.hash(createUserDto.password, 10);
        const avatarUrl = avatarFile?.filename ? `/image/avatar/${avatarFile.filename}` : null;
        const userCount = await this.usersRepository.count();
        const user = this.usersRepository.create({ name: createUserDto.name, email: createUserDto.email, password: passwordHash, avatar: avatarUrl, is_admin: userCount === 0 });
        await this.usersRepository.save(user);
        await this.workspacesService.processInvitesForNewUser(user.id, user.email);
        const accessToken = this.jwtService.sign({ sub: user.id, email: user.email }, {});
        return { accessToken, user: toPublicUser(user) };
    }

    async login(loginDto: LoginUserDto) {
        const user = await this.usersRepository.findOne({ where: { email: loginDto.email } });
        if (!user) throw new NotFoundException('User not found');
        const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
        if (!isPasswordValid) throw new UnauthorizedException('Invalid credentials');
        const accessToken = this.jwtService.sign({ sub: user.id, email: user.email }, {});
        return { accessToken, user: toPublicUser(user) };
    }
}
