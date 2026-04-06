"use client";

import { createContext, useContext, useState, useCallback } from "react";

type ActivePanel = "profile" | "thread" | null;

export type SidebarPanelKey = "dm" | "activity" | "files" | null;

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
    sidebarPanel: SidebarPanelKey;
    openProfile: (user?: PanelUser) => void;
    openThread: () => void;
    closePanel: () => void;
    openSidebarPanel: (key: SidebarPanelKey) => void;
    closeSidebarPanel: () => void;
};

export const PanelContext = createContext<PanelContextType | undefined>(undefined);

export function PanelProvider({ children }: { children: React.ReactNode }) {
    const [activePanel, setActivePanel] = useState<ActivePanel>(null);
    const [profileUser, setProfileUser] = useState<PanelUser | null>(null);
    const [sidebarPanel, setSidebarPanel] = useState<SidebarPanelKey>(null);

    const openProfile = useCallback((user?: PanelUser) => {
        if (user) setProfileUser(user);
        setActivePanel("profile");
    }, []);

    const openThread = useCallback(() => setActivePanel("thread"), []);

    const closePanel = useCallback(() => {
        setActivePanel(null);
        setProfileUser(null);
    }, []);

    const openSidebarPanel = useCallback((key: SidebarPanelKey) => {
        setSidebarPanel(key);
    }, []);

    const closeSidebarPanel = useCallback(() => {
        setSidebarPanel(null);
    }, []);

    return (
        <PanelContext.Provider value={{ activePanel, profileUser, sidebarPanel, openProfile, openThread, closePanel, openSidebarPanel, closeSidebarPanel }}>
            {children}
        </PanelContext.Provider>
    );
}

export function usePanel() {
    const ctx = useContext(PanelContext);
    if (!ctx) throw new Error("usePanel must be used inside PanelProvider");
    return ctx;
}
