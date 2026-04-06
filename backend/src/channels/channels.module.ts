import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChannelsController } from './channels.controller';
import { ChannelsService } from './channels.service';
import { Channel } from './entities/channel.entity';
import { User } from '../users/entities/user.entity';
import { WorkspaceMemberSuspension } from '../workspaces/entities/workspace-member-suspension.entity';
import { ChannelCrudService } from './services/channel-crud.service';
import { ChannelDmService } from './services/channel-dm.service';
import { ChannelMemberService } from './services/channel-member.service';
import { SharedModule } from '../shared/shared.module';

@Module({
  imports: [TypeOrmModule.forFeature([Channel, User, WorkspaceMemberSuspension]), SharedModule],
  controllers: [ChannelsController],
  providers: [ChannelsService, ChannelCrudService, ChannelDmService, ChannelMemberService],
})
export class ChannelsModule { }
