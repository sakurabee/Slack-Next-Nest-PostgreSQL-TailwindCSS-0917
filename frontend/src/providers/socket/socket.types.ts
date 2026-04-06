import { Socket } from "socket.io-client";

export type WorkspaceUpdate = { workspace_id: number; name: string; avatar: string | null };

export type SocketContextType = {
    socket: Socket | null;
    workspaceUpdate: WorkspaceUpdate | null;
};
