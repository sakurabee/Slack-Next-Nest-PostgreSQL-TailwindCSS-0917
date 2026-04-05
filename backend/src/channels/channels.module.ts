import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChannelsController } from './channels.controller';
import { ChannelsService } from './channels.service';
import { Channel } from './entities/channel.entity';
import { User } from '../users/entities/user.entity';
import { WorkspaceMemberSuspension } from '../workspaces/entities/workspace-member-suspension.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Channel, User, WorkspaceMemberSuspension])],
  controllers: [ChannelsController],
  providers: [ChannelsService],
})
export class ChannelsModule { }
