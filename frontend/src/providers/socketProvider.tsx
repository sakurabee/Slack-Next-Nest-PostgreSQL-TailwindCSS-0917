"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

type SocketContextType = {
  socket: Socket | null;
};

const SocketContext = createContext<SocketContextType>({ socket: null });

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

  // Read token from localStorage and watch for changes (login/logout)
  useEffect(() => {
    const read = () => setToken(localStorage.getItem("accessToken"));
    read();

    // Re-read when storage changes (e.g. login in another tab)
    window.addEventListener("storage", read);

    // Poll every 500ms until a token appears (covers same-tab login)
    const interval = setInterval(read, 500);

    return () => {
      window.removeEventListener("storage", read);
      clearInterval(interval);
    };
  }, []);

  // Re-create socket whenever the token changes
  useEffect(() => {
    const instance = io(socketBaseUrl(), {
      transports: ["polling", "websocket"],
      withCredentials: true,
      reconnection: true,
      auth: { token },
    });

    setSocket(instance);

    return () => {
      instance.disconnect();
    };
  }, [token]);

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};