"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import User from "@/types/user";

// The logged-in user (mock)
export const CURRENT_USER: User = {
    displayName: "3-RIG",
    fullName: "RabbyDoe",
    username: "rabbydoe",
    avatar: "/init-avatar.png",
    status: "normal",
    role: "user",
};

type ProfileContextType = {
    selectedUser: User | null;
    setSelectedUser: (user: User | null) => void;
};

const ProfileContext = createContext<ProfileContextType>({
    selectedUser: null,
    setSelectedUser: () => { },
});

export function ProfileProvider({ children }: { children: ReactNode }) {
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    return (
        <ProfileContext.Provider value={{ selectedUser, setSelectedUser }}>
            {children}
        </ProfileContext.Provider>
    );
}

export const useProfile = () => useContext(ProfileContext);
