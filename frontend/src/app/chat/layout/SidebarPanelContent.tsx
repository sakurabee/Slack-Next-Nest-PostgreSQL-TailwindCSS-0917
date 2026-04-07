"use client";

import DMsPanel from "@/components/ui/SidebarPanels/DMsPanel";
import ActivityPanel from "@/components/ui/SidebarPanels/ActivityPanel";
import FilesPanel from "@/components/ui/SidebarPanels/FilesPanel";

export function SidebarPanelContent({ panel }: { panel: string }) {
    return (
        <div className="flex flex-1 min-w-0 h-[calc(100vh-40px)]">
            <div className="flex-1 min-w-0 overflow-hidden rounded-l-md transition-all duration-200">
                {panel === "dm" && <DMsPanel />}
                {panel === "activity" && <ActivityPanel />}
                {panel === "files" && <FilesPanel />}
            </div>
        </div>
    );
}
