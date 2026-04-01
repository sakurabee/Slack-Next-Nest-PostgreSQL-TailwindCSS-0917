"use client";

import { createContext, useContext, useState, useCallback } from "react";

type ActivePanel = "profile" | "thread" | null;

type PanelContextType = {
    activePanel: ActivePanel;
    openProfile: () => void;
    openThread: () => void;
    closePanel: () => void;
};

export const PanelContext = createContext<PanelContextType | undefined>(undefined);

export function PanelProvider({ children }: { children: React.ReactNode }) {
    const [activePanel, setActivePanel] = useState<ActivePanel>(null);

    const openProfile = useCallback(() => setActivePanel("profile"), []);
    const openThread = useCallback(() => setActivePanel("thread"), []);
    const closePanel = useCallback(() => setActivePanel(null), []);

    return (
        <PanelContext.Provider value={{ activePanel, openProfile, openThread, closePanel }}>
            {children}
        </PanelContext.Provider>
    );
}

export function usePanel() {
    const ctx = useContext(PanelContext);
    if (!ctx) throw new Error("usePanel must be used inside PanelProvider");
    return ctx;
}
