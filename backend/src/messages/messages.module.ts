import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './entities/message.entity';
import { Emoticon } from './entities/emoticon.entity';
import { FileEntity } from './entities/file.entity';
import { Channel } from '../channels/entities/channel.entity';
import { MessagesService } from './messages.service';
import { MessagesGateway } from './messages.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([Message, Emoticon, FileEntity, Channel])],
  providers: [MessagesService, MessagesGateway],
})
export class MessagesModule {}
