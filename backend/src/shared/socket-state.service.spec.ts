import { Test, TestingModule } from '@nestjs/testing';
import { SocketStateService } from './socket-state.service';

const mockServer = () => {
    const room = { emit: jest.fn() };
    return { to: jest.fn().mockReturnValue(room), emit: jest.fn(), _room: room };
};

describe('SocketStateService', () => {
    let service: SocketStateService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [SocketStateService],
        }).compile();
        service = module.get<SocketStateService>(SocketStateService);
    });

    it('server is null before setServer', () => {
        expect(service.server).toBeNull();
    });

    it('setServer stores the server instance', () => {
        const server = mockServer() as any;
        service.setServer(server);
        expect(service.server).toBe(server);
    });

    it('notifyUserRemoved emits WORKSPACE_REMOVED to user room', () => {
        const server = mockServer() as any;
        service.setServer(server);
        service.notifyUserRemoved(5, 10);
        expect(server.to).toHaveBeenCalledWith('user:5');
        expect(server._room.emit).toHaveBeenCalledWith('WORKSPACE_REMOVED', { workspace_id: 10 });
    });

    it('notifyUserBlocked emits WORKSPACE_BLOCKED to user room', () => {
        const server = mockServer() as any;
        service.setServer(server);
        const expiresAt = new Date();
        service.notifyUserBlocked(5, 10, expiresAt);
        expect(server.to).toHaveBeenCalledWith('user:5');
        expect(server._room.emit).toHaveBeenCalledWith('WORKSPACE_BLOCKED', { workspace_id: 10, expires_at: expiresAt });
    });

    it('notifyUserUnblocked emits WORKSPACE_UNBLOCKED to user room', () => {
        const server = mockServer() as any;
        service.setServer(server);
        service.notifyUserUnblocked(5, 10);
        expect(server._room.emit).toHaveBeenCalledWith('WORKSPACE_UNBLOCKED', { workspace_id: 10 });
    });

    it('notifyWorkspaceUpdated emits WORKSPACE_UPDATED to workspace room', () => {
        const server = mockServer() as any;
        service.setServer(server);
        service.notifyWorkspaceUpdated(10, { name: 'New Name', avatar: null });
        expect(server.to).toHaveBeenCalledWith('workspace:10');
        expect(server._room.emit).toHaveBeenCalledWith('WORKSPACE_UPDATED', { workspace_id: 10, name: 'New Name', avatar: null });
    });

    it('notifyWorkspaceDeleted emits WORKSPACE_DELETED to each member', () => {
        const server = mockServer() as any;
        service.setServer(server);
        service.notifyWorkspaceDeleted(10, [1, 2, 3]);
        expect(server.to).toHaveBeenCalledTimes(3);
        expect(server._room.emit).toHaveBeenCalledWith('WORKSPACE_DELETED', { workspace_id: 10 });
    });

    it('notifyMemberJoined emits MEMBER_JOINED to channel room', () => {
        const server = mockServer() as any;
        service.setServer(server);
        service.notifyMemberJoined(7, 'general', 3, 'Alice');
        expect(server.to).toHaveBeenCalledWith('channel:7');
        expect(server._room.emit).toHaveBeenCalledWith('MEMBER_JOINED', {
            channel_id: 7, channel_name: 'general', user_id: 3, user_name: 'Alice',
        });
    });

    it('does not throw when server is null', () => {
        expect(() => service.notifyUserRemoved(1, 1)).not.toThrow();
    });
});
