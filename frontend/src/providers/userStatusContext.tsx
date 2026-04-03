"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useSocket } from "@/providers/socketProvider";

export type UserStatus = "online" | "away" | "offline";

type UserStatusContextType = {
    statuses: Record<number, UserStatus>;
    setStatus: (userId: number, status: UserStatus) => void;
};

const UserStatusContext = createContext<UserStatusContextType>({
    statuses: {},
    setStatus: () => { },
});

export const useUserStatus = () => useContext(UserStatusContext);

export const UserStatusProvider = ({ children }: { children: React.ReactNode }) => {
    const [statuses, setStatuses] = useState<Record<number, UserStatus>>({});
    const { socket } = useSocket();

    const setStatus = useCallback((userId: number, status: UserStatus) => {
        setStatuses((prev) => ({ ...prev, [userId]: status }));
    }, []);

    useEffect(() => {
        if (!socket) return;

        const handler = (data: { user_id: number; status: UserStatus }) => {
            setStatus(data.user_id, data.status);
        };

        socket.on("USER_STATUS_CHANGED", handler);

        return () => {
            socket.off("USER_STATUS_CHANGED", handler);
        };
    }, [socket, setStatus]);

    return (
        <UserStatusContext.Provider value={{ statuses, setStatus }}>
            {children}
        </UserStatusContext.Provider>
    );
};
