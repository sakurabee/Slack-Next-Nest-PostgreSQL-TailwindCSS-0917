import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { WorkspacesModule } from '../workspaces/workspaces.module';
import { UserAuthService } from './services/user-auth.service';
import { UserCrudService } from './services/user-crud.service';

@Module({
  controllers: [UsersController],
  imports: [
    TypeOrmModule.forFeature([User]),
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? 'dev_secret_change_me',
      signOptions: { expiresIn: (process.env.JWT_EXPIRES_IN ?? '7d') as any },
    }),
    WorkspacesModule,
  ],
  providers: [UsersService, UserAuthService, UserCrudService],
  exports: [UsersService],
})
export class UsersModule { }
