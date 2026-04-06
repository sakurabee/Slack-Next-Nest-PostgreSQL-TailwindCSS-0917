"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Socket } from "socket.io-client";
import { SocketContextType, WorkspaceUpdate } from "./socket/socket.types";
import { useSocketConnection } from "./socket/useSocketConnection";

const SocketContext = createContext<SocketContextType>({ socket: null, workspaceUpdate: null });

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const read = () => setToken(localStorage.getItem("accessToken"));
    read();
    window.addEventListener("storage", read);
    const interval = setInterval(read, 500);
    return () => { window.removeEventListener("storage", read); clearInterval(interval); };
  }, []);

  const { socket, workspaceUpdate } = useSocketConnection(token);

  return (
    <SocketContext.Provider value={{ socket, workspaceUpdate }}>
      {children}
    </SocketContext.Provider>
  );
};
