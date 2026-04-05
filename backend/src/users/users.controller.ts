import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Param,
  Post,
  Req,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import type { Request } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as multer from 'multer';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post()
  @UseInterceptors(
    FileInterceptor('avatar', {
      storage: multer.diskStorage({
        destination: './public/image/avatar',
        filename: (_req, file, cb) => {
          const ext = file.originalname.split('.').pop()?.toLowerCase() || 'png';
          cb(null, `avatar-${Date.now()}-${Math.round(Math.random() * 1e6)}.${ext}`);
        },
      }),
      fileFilter: (_req, file, cb) => {
        if (!file.mimetype?.startsWith('image/')) return cb(null, false);
        cb(null, true);
      },
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  create(
    @Body() createUserDto: CreateUserDto,
    @UploadedFile() avatarFile?: any,
  ) {
    return this.usersService.create(createUserDto, avatarFile);
  }

  @Post('login')
  login(@Body() loginDto: LoginUserDto) {
    return this.usersService.login(loginDto);
  }

  /** Above `@Get(':id')` so `peers` is not parsed as an id. */
  @Get('peers')
  peers(@Req() req: Request) {
    const userId = Number((req as any)?.user?.sub);
    if (!Number.isFinite(userId)) {
      return { ok: false as const, error: 'not_authed' };
    }
    return this.usersService.listPeersForChat(userId);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(
    FileInterceptor('avatar', {
      storage: multer.diskStorage({
        destination: './public/image/avatar',
        filename: (_req, file, cb) => {
          const ext = file.originalname.split('.').pop();
          cb(null, `${Date.now()}-${Math.round(Math.random() * 1e6)}.${ext}`);
        },
      }),
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @UploadedFile() avatarFile?: any,
  ) {
    return this.usersService.update(id, updateUserDto, avatarFile);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
