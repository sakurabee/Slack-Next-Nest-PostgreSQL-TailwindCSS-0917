"use client";

import { useEffect, useState } from "react";
import { api } from "@/services/api";
import { useSocket } from "@/providers/socketProvider";
import { useChannel } from "@/hooks/useChannel";

export function useWorkspaceName() {
    const [workspaceName, setWorkspaceName] = useState("Workspace");
    const { workspaceUpdate } = useSocket();
    const { currentWorkspaceId } = useChannel();

    useEffect(() => {
        const wsId = currentWorkspaceId != null ? String(currentWorkspaceId) : (typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null);
        if (!wsId) return;
        api.get(`/workspaces/${wsId}`)
            .then((res: any) => { if (res?.ok && res?.workspace?.name) setWorkspaceName(res.workspace.name); })
            .catch(() => { });
    }, [currentWorkspaceId]);

    useEffect(() => {
        if (!workspaceUpdate) return;
        const wsId = currentWorkspaceId ?? (typeof window !== "undefined" ? Number(localStorage.getItem("currentWorkspaceId")) : null);
        if (workspaceUpdate.workspace_id === wsId) setWorkspaceName(workspaceUpdate.name);
    }, [workspaceUpdate, currentWorkspaceId]);

    return workspaceName;
}
