import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { MessageScheduledService } from './message-scheduled.service';
import { ScheduledMessage } from '../entities/scheduled-message.entity';

const mockScheduled = (overrides: Partial<ScheduledMessage> = {}): ScheduledMessage => ({
    id: 1, sender_id: 1, channel_id: 1, content: 'hello',
    forwarded_content: null, forwarded_from: null,
    send_at: new Date(Date.now() + 60_000), delivered: false,
    sender: null as any, ...overrides,
} as ScheduledMessage);

describe('MessageScheduledService', () => {
    let service: MessageScheduledService;
    let repo: any;

    beforeEach(async () => {
        repo = { create: jest.fn(), save: jest.fn(), find: jest.fn(), update: jest.fn() };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                MessageScheduledService,
                { provide: getRepositoryToken(ScheduledMessage), useValue: repo },
            ],
        }).compile();

        service = module.get<MessageScheduledService>(MessageScheduledService);
    });

    describe('scheduleForward', () => {
        it('creates and saves a scheduled message', async () => {
            const sm = mockScheduled();
            repo.create.mockReturnValue(sm);
            repo.save.mockResolvedValue(sm);

            const result = await service.scheduleForward({
                sender_id: 1, channel_id: 1, content: 'hello',
                forwarded_content: null, forwarded_from: null,
                send_at: new Date(Date.now() + 60_000),
            });

            expect(repo.save).toHaveBeenCalled();
            expect(result.delivered).toBe(false);
        });
    });

    describe('getDueScheduledMessages', () => {
        it('returns undelivered messages past send_at', async () => {
            const sm = mockScheduled({ send_at: new Date(Date.now() - 1000) });
            repo.find.mockResolvedValue([sm]);
            const result = await service.getDueScheduledMessages();
            expect(result).toHaveLength(1);
        });
    });

    describe('markScheduledDelivered', () => {
        it('calls update with delivered=true', async () => {
            repo.update.mockResolvedValue({ affected: 1 });
            await service.markScheduledDelivered(1);
            expect(repo.update).toHaveBeenCalledWith(1, { delivered: true });
        });
    });
});
