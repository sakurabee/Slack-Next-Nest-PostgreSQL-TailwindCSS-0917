import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Message } from '../entities/message.entity';
import { Emoticon } from '../entities/emoticon.entity';
import { FileEntity } from '../entities/file.entity';
import { Mention } from '../entities/mention.entity';
import { Channel } from '../../channels/entities/channel.entity';
import { Workspace } from '../../workspaces/entities/workspace.entity';

@Injectable()
export class MessageAdminDeleteService {
    constructor(
        @InjectRepository(Message) private readonly messageRepository: Repository<Message>,
        @InjectRepository(Emoticon) private readonly emoticonRepository: Repository<Emoticon>,
        @InjectRepository(FileEntity) private readonly fileRepository: Repository<FileEntity>,
        @InjectRepository(Mention) private readonly mentionRepository: Repository<Mention>,
        @InjectRepository(Channel) private readonly channelRepository: Repository<Channel>,
        @InjectRepository(Workspace) private readonly workspaceRepository: Repository<Workspace>,
    ) { }

    private async isWorkspaceAdmin(workspaceId: number, userId: number): Promise<boolean> {
        if (!workspaceId || !userId) return false;
        const workspace = await this.workspaceRepository.findOne({ where: { id: workspaceId }, select: { creator_id: true } });
        return workspace?.creator_id === userId;
    }

    async deleteAllChannelMessages(channelId: number, requesterId: number) {
        const channel = await this.channelRepository.findOne({ where: { id: channelId }, relations: { creator: true } });
        if (!channel) throw new NotFoundException('Channel not found');
        const isChannelCreator = channel.creator?.id === requesterId;
        const isWorkspaceAdmin = await this.isWorkspaceAdmin(channel.workspace_id, requesterId);
        if (!isChannelCreator && !isWorkspaceAdmin) throw new BadRequestException('Only the channel creator or workspace admin can delete all messages');
        const messages = await this.messageRepository.find({ where: { channel_id: channelId }, select: { id: true } });
        if (messages.length > 0) {
            const ids = messages.map((m) => m.id);
            await this.mentionRepository.delete({ message_id: In(ids) });
            await this.emoticonRepository.delete({ message_id: In(ids) });
            await this.fileRepository.delete({ message_id: In(ids) });
            await this.messageRepository.delete({ channel_id: channelId });
        }
        return { deleted: true, channel_id: channelId };
    }

    async deleteMessageAsAdmin(messageId: number, requesterId: number) {
        const message = await this.messageRepository.findOne({ where: { id: messageId } });
        if (!message) throw new NotFoundException('Message not found');
        if (message.sender_id === requesterId) {
            await this.messageRepository.remove(message);
            return { deleted: true, id: messageId, channel_id: message.channel_id };
        }
        const channel = await this.channelRepository.findOne({ where: { id: message.channel_id }, relations: { creator: true } });
        const isChannelCreator = channel?.creator?.id === requesterId;
        const isWorkspaceAdmin = channel ? await this.isWorkspaceAdmin(channel.workspace_id, requesterId) : false;
        if (!isChannelCreator && !isWorkspaceAdmin) throw new BadRequestException('You do not have permission to delete this message');
        await this.messageRepository.remove(message);
        return { deleted: true, id: messageId, channel_id: message.channel_id };
    }
}
