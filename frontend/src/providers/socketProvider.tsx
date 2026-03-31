"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { getSocketOrigin } from "@/config/publicBackend";

type SocketContextType = {
  socket: Socket | null;
};

const SocketContext = createContext<SocketContextType>({
  socket: null,
});

export const useSocket = () => useContext(SocketContext);

function socketBaseUrl() {
  const explicit = process.env.NEXT_PUBLIC_SOCKET_URL;
  if (explicit) return explicit;
  const rawApi = process.env.NEXT_PUBLIC_API_URL ?? "http://192.168.137.107:5000";
  return rawApi.replace(/\/api\/?$/, "");
}

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const socketInstance = io(socketBaseUrl(), {
      // Keep polling fallback for LAN/reverse-proxy environments where
      // websocket upgrade can fail intermittently.
      transports: ["polling", "websocket"],
      withCredentials: true,
      reconnection: true,
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};