import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { MessageCrudService } from './message-crud.service';
import { Message } from '../entities/message.entity';
import { MessageMapperService } from './message-mapper.service';

const mockMessage = (overrides: Partial<Message> = {}): Message => ({
    id: 1, sender_id: 1, channel_id: 1, parent_id: null,
    content: 'Hello', sender: null as any, channel: null as any,
    emoticons: [], files: [], created_at: new Date(), updated_at: new Date(), ...overrides,
} as Message);

describe('MessageCrudService', () => {
    let service: MessageCrudService;
    let messageRepo: any;
    let mapper: any;

    beforeEach(async () => {
        messageRepo = { create: jest.fn(), save: jest.fn(), find: jest.fn(), findOne: jest.fn(), remove: jest.fn() };
        mapper = { mapMessageForClient: jest.fn((m) => ({ id: m.id, content: m.content })) };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                MessageCrudService,
                { provide: getRepositoryToken(Message), useValue: messageRepo },
                { provide: MessageMapperService, useValue: mapper },
            ],
        }).compile();

        service = module.get<MessageCrudService>(MessageCrudService);
    });

    describe('createMessage', () => {
        it('creates and saves a message', async () => {
            const msg = mockMessage();
            messageRepo.create.mockReturnValue(msg);
            messageRepo.save.mockResolvedValue(msg);

            const result = await service.createMessage({ sender_id: 1, channel_id: 1, content: 'Hello' });
            expect(messageRepo.save).toHaveBeenCalled();
            expect(result.content).toBe('Hello');
        });
    });

    describe('getChannelMessages', () => {
        it('returns mapped messages', async () => {
            messageRepo.find.mockResolvedValue([mockMessage()]);
            const result = await service.getChannelMessages(1);
            expect(result).toHaveLength(1);
            expect(mapper.mapMessageForClient).toHaveBeenCalled();
        });
    });

    describe('updateMessage', () => {
        it('throws NotFoundException when message not found', async () => {
            messageRepo.findOne.mockResolvedValue(null);
            await expect(service.updateMessage({ id: 99, content: 'new' })).rejects.toThrow(NotFoundException);
        });

        it('updates content and saves', async () => {
            const msg = mockMessage();
            messageRepo.findOne.mockResolvedValue(msg);
            messageRepo.save.mockResolvedValue({ ...msg, content: 'updated' });

            const result = await service.updateMessage({ id: 1, content: 'updated' });
            expect(result.content).toBe('updated');
        });
    });

    describe('deleteMessage', () => {
        it('throws NotFoundException when message not found', async () => {
            messageRepo.findOne.mockResolvedValue(null);
            await expect(service.deleteMessage({ id: 99 })).rejects.toThrow(NotFoundException);
        });

        it('removes message and returns deleted flag', async () => {
            messageRepo.findOne.mockResolvedValue(mockMessage());
            messageRepo.remove.mockResolvedValue(undefined);

            const result = await service.deleteMessage({ id: 1 });
            expect(result.deleted).toBe(true);
            expect(result.id).toBe(1);
        });
    });

    describe('findMessageById', () => {
        it('returns null when not found', async () => {
            messageRepo.findOne.mockResolvedValue(null);
            const result = await service.findMessageById(99);
            expect(result).toBeNull();
        });

        it('returns message when found', async () => {
            const msg = mockMessage();
            messageRepo.findOne.mockResolvedValue(msg);
            const result = await service.findMessageById(1);
            expect(result?.id).toBe(1);
        });
    });

    describe('getChannelForMessage', () => {
        it('throws NotFoundException when message not found', async () => {
            messageRepo.findOne.mockResolvedValue(null);
            await expect(service.getChannelForMessage(99)).rejects.toThrow(NotFoundException);
        });

        it('returns channel_id', async () => {
            messageRepo.findOne.mockResolvedValue(mockMessage({ channel_id: 5 }));
            const result = await service.getChannelForMessage(1);
            expect(result).toBe(5);
        });
    });
});
