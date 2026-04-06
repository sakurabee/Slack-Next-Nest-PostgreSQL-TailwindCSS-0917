"use client";

import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { WorkspaceUpdate } from "./socket.types";
import { socketBaseUrl, forceLogout } from "./socket.utils";

export function useSocketConnection(token: string | null) {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [workspaceUpdate, setWorkspaceUpdate] = useState<WorkspaceUpdate | null>(null);
    const lastEmittedStatus = useRef<string | null>(null);
    const lastEmitTime = useRef<number>(0);

    useEffect(() => {
        const workspaceId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
        const instance = io(socketBaseUrl(), {
            transports: ["polling", "websocket"],
            withCredentials: true,
            reconnection: true,
            auth: { token, workspaceId: workspaceId ? Number(workspaceId) : undefined },
        });
        setSocket(instance);

        const emitStatus = (status: string) => {
            const now = Date.now();
            if (lastEmittedStatus.current === status && now - lastEmitTime.current < 30_000) return;
            lastEmittedStatus.current = status;
            lastEmitTime.current = now;
            instance.emit("USER_STATUS_UPDATE", { status });
        };

        instance.on("connect", () => {
            emitStatus("online");
            const wsId = typeof window !== "undefined" ? Number(localStorage.getItem("currentWorkspaceId")) : 0;
            if (wsId) instance.emit("JOIN_WORKSPACE", { workspace_id: wsId });
        });

        instance.on("WORKSPACE_REMOVED", () => { instance.disconnect(); forceLogout("removed"); });
        instance.on("WORKSPACE_DELETED", () => { instance.disconnect(); forceLogout("workspace_deleted"); });
        instance.on("WORKSPACE_UPDATED", (data: WorkspaceUpdate) => setWorkspaceUpdate(data));
        instance.on("WORKSPACE_BLOCKED", () => window.location.reload());
        instance.on("WORKSPACE_UNBLOCKED", () => window.location.reload());

        const onVisibilityChange = () => emitStatus(document.visibilityState === "visible" ? "online" : "away");
        const onFocus = () => emitStatus("online");
        const onBlur = () => emitStatus("away");

        document.addEventListener("visibilitychange", onVisibilityChange);
        window.addEventListener("focus", onFocus);
        window.addEventListener("blur", onBlur);

        return () => {
            document.removeEventListener("visibilitychange", onVisibilityChange);
            window.removeEventListener("focus", onFocus);
            window.removeEventListener("blur", onBlur);
            instance.disconnect();
        };
    }, [token]);

    return { socket, workspaceUpdate };
}
