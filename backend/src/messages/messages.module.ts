import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { Message } from './entities/message.entity';
import { Emoticon } from './entities/emoticon.entity';
import { FileEntity } from './entities/file.entity';
import { Mention } from './entities/mention.entity';
import { Bookmark } from './entities/bookmark.entity';
import { ScheduledMessage } from './entities/scheduled-message.entity';
import { Channel } from '../channels/entities/channel.entity';
import { User } from '../users/entities/user.entity';
import { WorkspaceMemberSuspension } from '../workspaces/entities/workspace-member-suspension.entity';
import { Workspace } from '../workspaces/entities/workspace.entity';
import { MessagesGateway } from './messages.gateway';
import { MessagesController } from './messages.controller';
import { UsersModule } from '../users/users.module';
import { MessageMapperService } from './services/message-mapper.service';
import { MessageCrudService } from './services/message-crud.service';
import { MessageThreadService } from './services/message-thread.service';
import { MessageEmoticonService } from './services/message-emoticon.service';
import { MessageFileService } from './services/message-file.service';
import { MessageMentionService } from './services/message-mention.service';
import { MessageBookmarkService } from './services/message-bookmark.service';
import { MessageScheduledService } from './services/message-scheduled.service';
import { MessageFeedService } from './services/message-feed.service';
import { MessagesFacadeService } from './services/messages-facade.service';
import { MessageChannelQueryService } from './services/message-channel-query.service';
import { MessageAdminDeleteService } from './services/message-admin-delete.service';

const entities = [Message, Emoticon, FileEntity, Mention, Bookmark, ScheduledMessage, Channel, User, WorkspaceMemberSuspension, Workspace];
const services = [
  MessageMapperService, MessageCrudService, MessageThreadService, MessageEmoticonService,
  MessageFileService, MessageMentionService, MessageBookmarkService, MessageScheduledService,
  MessageFeedService, MessageChannelQueryService, MessageAdminDeleteService, MessagesFacadeService,
];

@Module({
  imports: [
    TypeOrmModule.forFeature(entities),
    JwtModule.register({ secret: process.env.JWT_SECRET ?? 'dev_secret_change_me' }),
    UsersModule,
  ],
  controllers: [MessagesController],
  providers: [...services, MessagesGateway],
  exports: [MessagesFacadeService],
})
export class MessagesModule { }
