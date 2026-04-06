import { Injectable } from '@nestjs/common';
import { MessageCrudService } from './message-crud.service';
import { MessageThreadService } from './message-thread.service';
import { MessageEmoticonService } from './message-emoticon.service';
import { MessageFileService } from './message-file.service';
import { MessageMentionService } from './message-mention.service';
import { MessageBookmarkService } from './message-bookmark.service';
import { MessageScheduledService } from './message-scheduled.service';
import { MessageFeedService } from './message-feed.service';
import { MessageChannelQueryService } from './message-channel-query.service';
import { MessageAdminDeleteService } from './message-admin-delete.service';

export function buildForwardContent(forwardedContent: string | null, forwardedFrom: string | null, note: string): string {
    const parts: string[] = [];
    if (forwardedContent) {
        const attribution = forwardedFrom ? `Forwarded from ${forwardedFrom}:\n` : 'Forwarded message:\n';
        parts.push(`${attribution}${forwardedContent}`);
    }
    if (note.trim()) parts.push(note.trim());
    return parts.join('\n\n');
}

@Injectable()
export class MessagesFacadeService {
    constructor(
        private readonly crud: MessageCrudService,
        private readonly thread: MessageThreadService,
        private readonly emoticon: MessageEmoticonService,
        private readonly file: MessageFileService,
        private readonly mention: MessageMentionService,
        private readonly bookmark: MessageBookmarkService,
        private readonly scheduled: MessageScheduledService,
        private readonly feed: MessageFeedService,
        private readonly channelQuery: MessageChannelQueryService,
        private readonly adminDelete: MessageAdminDeleteService,
    ) { }

    // Channel helpers
    getVisibleChannels = (uid: number, wsId: number) => this.channelQuery.getVisibleChannels(uid, wsId);
    getChannelName = (id: number) => this.channelQuery.getChannelName(id);
    getSenderName = (id: number) => this.channelQuery.getSenderName(id);
    getWorkspaceCreatorId = (id: number) => this.channelQuery.getWorkspaceCreatorId(id);
    getChannelMembers = (id: number) => this.channelQuery.getChannelMembers(id);
    getChannelMemberIds = (id: number) => this.channelQuery.getChannelMemberIds(id);

    // CRUD
    createMessage = (p: Parameters<MessageCrudService['createMessage']>[0]) => this.crud.createMessage(p);
    getChannelMessages = (id: number) => this.crud.getChannelMessages(id);
    updateMessage = (p: Parameters<MessageCrudService['updateMessage']>[0]) => this.crud.updateMessage(p);
    findMessageById = (id: number) => this.crud.findMessageById(id);
    deleteMessage = (p: Parameters<MessageCrudService['deleteMessage']>[0]) => this.crud.deleteMessage(p);
    deleteAllChannelMessages = (cId: number, rId: number) => this.adminDelete.deleteAllChannelMessages(cId, rId);
    deleteMessageAsAdmin = (mId: number, rId: number) => this.adminDelete.deleteMessageAsAdmin(mId, rId);
    getChannelForMessage = (id: number) => this.crud.getChannelForMessage(id);

    // Thread
    getThreadPreview = (id: number) => this.thread.getThreadPreview(id);
    getThreadMessages = (id: number) => this.thread.getThreadMessages(id);

    // Emoticon
    createEmoticon = (p: Parameters<MessageEmoticonService['createEmoticon']>[0]) => this.emoticon.createEmoticon(p);
    toggleEmoticon = (p: Parameters<MessageEmoticonService['toggleEmoticon']>[0]) => this.emoticon.toggleEmoticon(p);

    // File
    createFile = (p: Parameters<MessageFileService['createFile']>[0]) => this.file.createFile(p);
    getFiles = (id: number) => this.file.getFiles(id);

    // Mention
    processMentions = (mId: number, cId: number, content: string) => this.mention.processMentions(mId, cId, content);
    getUnreadMentions = (uid: number) => this.mention.getUnreadMentions(uid);
    markMentionsRead = (uid: number, mid?: number) => this.mention.markMentionsRead(uid, mid);

    // Bookmark
    toggleBookmark = (uid: number, mid: number) => this.bookmark.toggleBookmark(uid, mid);
    isBookmarked = (uid: number, mid: number) => this.bookmark.isBookmarked(uid, mid);

    // Scheduled
    scheduleForward = (p: Parameters<MessageScheduledService['scheduleForward']>[0]) => this.scheduled.scheduleForward(p);
    getDueScheduledMessages = () => this.scheduled.getDueScheduledMessages();
    markScheduledDelivered = (id: number) => this.scheduled.markScheduledDelivered(id);

    async forwardNow(payload: { sender_id: number; channel_id: number; content: string; forwarded_content: string | null; forwarded_from: string | null }) {
        const combined = buildForwardContent(payload.forwarded_content, payload.forwarded_from, payload.content);
        return this.crud.createMessage({ sender_id: payload.sender_id, channel_id: payload.channel_id, parent_id: null, content: combined });
    }

    async getBookmarkedMessageIds(userId: number, workspaceId: number): Promise<number[]> {
        const channels = await this.channelQuery.getVisibleChannels(userId, workspaceId);
        return this.bookmark.getBookmarkedMessageIds(userId, channels.map((c) => c.id));
    }

    async getWorkspaceFiles(userId: number, workspaceId: number) {
        const channels = await this.channelQuery.getVisibleChannels(userId, workspaceId);
        return this.file.getWorkspaceFiles(channels.map((c) => c.id), new Map(channels.map((c) => [c.id, c])));
    }

    async getThreadedMessages(userId: number, workspaceId: number) {
        const channels = await this.channelQuery.getVisibleChannels(userId, workspaceId);
        return this.thread.getThreadedMessages(userId, workspaceId, channels.map((c) => c.id), new Map(channels.map((c) => [c.id, c])));
    }

    async getSentMessages(userId: number, workspaceId: number) {
        const channels = await this.channelQuery.getVisibleChannels(userId, workspaceId);
        return this.feed.getSentMessages(userId, channels.map((c) => c.id), new Map(channels.map((c) => [c.id, c])));
    }

    async getActivityFeed(userId: number, workspaceId: number) {
        const channels = await this.channelQuery.getVisibleChannels(userId, workspaceId);
        return this.feed.getActivityFeed(channels.map((c) => c.id), new Map(channels.map((c) => [c.id, c])));
    }

    async searchMessages(userId: number, workspaceId: number, query: string) {
        const channels = await this.channelQuery.getVisibleChannels(userId, workspaceId);
        return this.feed.searchMessages(channels.map((c) => c.id), new Map(channels.map((c) => [c.id, c])), query);
    }
}
