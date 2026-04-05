import { Injectable } from '@nestjs/common';
import { Server } from 'socket.io';

/**
 * Holds a reference to the Socket.IO server instance.
 * Set by MessagesGateway on init; consumed by any module that needs
 * to push real-time events without creating circular dependencies.
 */
@Injectable()
export class SocketStateService {
    private _server: Server | null = null;

    setServer(server: Server) {
        this._server = server;
    }

    get server(): Server | null {
        return this._server;
    }

    private userRoom(userId: number) {
        return `user:${userId}`;
    }

    notifyUserRemoved(userId: number, workspaceId: number) {
        this._server?.to(this.userRoom(userId)).emit('WORKSPACE_REMOVED', { workspace_id: workspaceId });
    }

    notifyUserBlocked(userId: number, workspaceId: number, expiresAt: Date | null) {
        this._server?.to(this.userRoom(userId)).emit('WORKSPACE_BLOCKED', {
            workspace_id: workspaceId,
            expires_at: expiresAt,
        });
    }

    notifyUserUnblocked(userId: number, workspaceId: number) {
        this._server?.to(this.userRoom(userId)).emit('WORKSPACE_UNBLOCKED', { workspace_id: workspaceId });
    }
}
