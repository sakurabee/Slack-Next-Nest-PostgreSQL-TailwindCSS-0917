"use client";

import { createContext, useContext, useState, useCallback } from "react";

type ActivePanel = "profile" | "thread" | null;

export type PanelUser = {
    id?: number;
    name: string;
    name1: string;
    avatar: string;
    email: string;
    status: "online" | "offline";
    lastSeen: string;
    isSelf?: boolean;
};

type PanelContextType = {
    activePanel: ActivePanel;
    profileUser: PanelUser | null;
    openProfile: (user?: PanelUser) => void;
    openThread: () => void;
    closePanel: () => void;
};

export const PanelContext = createContext<PanelContextType | undefined>(undefined);

export function PanelProvider({ children }: { children: React.ReactNode }) {
    const [activePanel, setActivePanel] = useState<ActivePanel>(null);
    const [profileUser, setProfileUser] = useState<PanelUser | null>(null);

    const openProfile = useCallback((user?: PanelUser) => {
        if (user) setProfileUser(user);
        setActivePanel("profile");
    }, []);

    const openThread = useCallback(() => setActivePanel("thread"), []);

    const closePanel = useCallback(() => {
        setActivePanel(null);
        setProfileUser(null);
    }, []);

    return (
        <PanelContext.Provider value={{ activePanel, profileUser, openProfile, openThread, closePanel }}>
            {children}
        </PanelContext.Provider>
    );
}

export function usePanel() {
    const ctx = useContext(PanelContext);
    if (!ctx) throw new Error("usePanel must be used inside PanelProvider");
    return ctx;
}
