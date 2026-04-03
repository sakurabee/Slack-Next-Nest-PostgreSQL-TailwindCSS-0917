import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Not, Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { User } from './entities/user.entity';
import { UpdateUserDto } from './dto/update-user.dto';
import { WorkspacesService } from '../workspaces/workspaces.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly workspacesService: WorkspacesService,
  ) { }

  private toPublicUser(user: User) {
    return {
      id: user.id,
      name: user.name,
      display_name: user.display_name,
      email: user.email,
      avatar: user.avatar,
      status: user.status,
      title: user.title,
      name_pronunciation: user.name_pronunciation,
      timezone: user.timezone,
      is_admin: user.is_admin,
      created_at: user.createdAt,
      updated_at: user.updatedAt,
    };
  }

  async create(createUserDto: CreateUserDto, avatarFile?: { filename?: string } | null) {
    if (createUserDto.password !== createUserDto.confirm) {
      throw new BadRequestException('Passwords do not match');
    }

    const existing = await this.usersRepository.findOne({
      where: { email: createUserDto.email },
    });
    if (existing) {
      throw new ConflictException('Email already in use');
    }

    const passwordHash = await bcrypt.hash(createUserDto.password, 10);
    const avatarUrl = avatarFile?.filename ? `/image/avatar/${avatarFile.filename}` : null;

    const userCount = await this.usersRepository.count();
    const isFirstUser = userCount === 0;

    const user = this.usersRepository.create({
      name: createUserDto.name,
      email: createUserDto.email,
      password: passwordHash,
      avatar: avatarUrl,
      is_admin: isFirstUser,
    });

    await this.usersRepository.save(user);

    // Process any pending workspace invites for this email
    await this.workspacesService.processInvitesForNewUser(user.id, user.email);

    const accessToken = this.jwtService.sign(
      { sub: user.id, email: user.email },
      {},
    );

    return {
      accessToken,
      user: this.toPublicUser(user),
    };
  }

  async login(loginDto: LoginUserDto) {
    const user = await this.usersRepository.findOne({
      where: { email: loginDto.email },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const accessToken = this.jwtService.sign(
      { sub: user.id, email: user.email },
      {},
    );

    return {
      accessToken,
      user: this.toPublicUser(user),
    };
  }

  findAll() {
    return this.usersRepository.find().then((users) =>
      users.map((u) => this.toPublicUser(u)),
    );
  }

  /** Other users for DM sidebar (excludes requester). */
  async listPeersForChat(requesterId: number) {
    const rows = await this.usersRepository.find({
      where: { id: Not(requesterId) },
      order: { id: 'ASC' },
      select: {
        id: true,
        name: true,
        email: true,
        display_name: true,
        avatar: true,
        status: true,
      },
    });
    return {
      ok: true as const,
      members: rows.map((m) => ({
        id: m.id,
        name: m.name,
        email: m.email,
        display_name: m.display_name,
        avatar: m.avatar,
        status: m.status ?? 'online',
      })),
    };
  }

  async findOne(id: string) {
    const user = await this.usersRepository.findOne({ where: { id: Number(id) } });
    return user ? this.toPublicUser(user) : null;
  }

  async update(id: string, updateUserDto: UpdateUserDto, avatarFile?: { filename?: string } | null) {
    const updatePayload: any = { ...updateUserDto };
    if (updatePayload.password) {
      updatePayload.password = await bcrypt.hash(updatePayload.password, 10);
    }
    delete updatePayload.confirm;
    if (avatarFile?.filename) {
      updatePayload.avatar = `/image/avatar/${avatarFile.filename}`;
    }
    await this.usersRepository.update(Number(id), updatePayload);
    const user = await this.usersRepository.findOne({ where: { id: Number(id) } });
    return user ? this.toPublicUser(user) : null;
  }

  async remove(id: string) {
    await this.usersRepository.delete(Number(id));
    return { deleted: true };
  }

  async updateStatus(userId: number, status: string): Promise<void> {
    await this.usersRepository.update(userId, { status });
  }
}
