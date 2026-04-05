"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";

type WorkspaceUpdate = { workspace_id: number; name: string; avatar: string | null };

type SocketContextType = {
  socket: Socket | null;
  /** Latest workspace update received via socket */
  workspaceUpdate: WorkspaceUpdate | null;
};

const SocketContext = createContext<SocketContextType>({ socket: null, workspaceUpdate: null });

export const useSocket = () => useContext(SocketContext);

function socketBaseUrl() {
  const explicit = process.env.NEXT_PUBLIC_SOCKET_URL;
  if (explicit) return explicit;
  const rawApi = process.env.NEXT_PUBLIC_API_URL ?? "http://192.168.137.118:5000";
  return rawApi.replace(/\/api\/?$/, "");
}

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [workspaceUpdate, setWorkspaceUpdate] = useState<WorkspaceUpdate | null>(null);
  const lastEmittedStatus = useRef<string | null>(null);
  const lastEmitTime = useRef<number>(0);

  useEffect(() => {
    const read = () => setToken(localStorage.getItem("accessToken"));
    read();
    window.addEventListener("storage", read);
    const interval = setInterval(read, 500);
    return () => {
      window.removeEventListener("storage", read);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const workspaceId = typeof window !== "undefined"
      ? localStorage.getItem("currentWorkspaceId")
      : null;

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
      // Also join workspace room explicitly after connect
      const wsId = typeof window !== "undefined"
        ? Number(localStorage.getItem("currentWorkspaceId"))
        : 0;
      if (wsId) instance.emit("JOIN_WORKSPACE", { workspace_id: wsId });
    });

    // Admin removed this user from the workspace — force logout
    instance.on("WORKSPACE_REMOVED", () => {
      instance.disconnect();
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      localStorage.removeItem("currentWorkspaceId");
      window.location.href = "/auth/login?reason=removed";
    });

    // Workspace was deleted by admin
    instance.on("WORKSPACE_DELETED", () => {
      instance.disconnect();
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      localStorage.removeItem("currentWorkspaceId");
      window.location.href = "/auth/login?reason=workspace_deleted";
    });

    // Workspace name/avatar updated
    instance.on("WORKSPACE_UPDATED", (data: WorkspaceUpdate) => {
      setWorkspaceUpdate(data);
    });

    // Admin blocked this user — reload so UI reflects blocked state
    instance.on("WORKSPACE_BLOCKED", () => {
      window.location.reload();
    });

    // Admin unblocked this user — reload so UI reflects unblocked state
    instance.on("WORKSPACE_UNBLOCKED", () => {
      window.location.reload();
    });

    // Admin removed this user from the workspace — force logout
    instance.on("WORKSPACE_REMOVED", () => {
      instance.disconnect();
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      localStorage.removeItem("currentWorkspaceId");
      window.location.href = "/auth/login?reason=removed";
    });

    // Admin blocked this user — reload so UI reflects blocked state
    instance.on("WORKSPACE_BLOCKED", () => {
      window.location.reload();
    });

    // Admin unblocked this user — reload so UI reflects unblocked state
    instance.on("WORKSPACE_UNBLOCKED", () => {
      window.location.reload();
    });

    const onVisibilityChange = () => {
      emitStatus(document.visibilityState === "visible" ? "online" : "away");
    };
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

  return (
    <SocketContext.Provider value={{ socket, workspaceUpdate }}>
      {children}
    </SocketContext.Provider>
  );
};
