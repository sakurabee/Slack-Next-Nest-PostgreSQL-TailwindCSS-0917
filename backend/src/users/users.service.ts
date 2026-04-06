import { Injectable } from '@nestjs/common';
import { UserAuthService } from './services/user-auth.service';
import { UserCrudService } from './services/user-crud.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly auth: UserAuthService,
    private readonly crud: UserCrudService,
  ) { }

  create = (dto: CreateUserDto, avatar?: { filename?: string } | null) => this.auth.create(dto, avatar);
  login = (dto: LoginUserDto) => this.auth.login(dto);
  findAll = () => this.crud.findAll();
  listPeersForChat = (id: number) => this.crud.listPeersForChat(id);
  findOne = (id: string) => this.crud.findOne(id);
  update = (id: string, dto: UpdateUserDto, avatar?: { filename?: string } | null) => this.crud.update(id, dto, avatar);
  remove = (id: string) => this.crud.remove(id);
  updateStatus = (userId: number, status: string) => this.crud.updateStatus(userId, status);
}
