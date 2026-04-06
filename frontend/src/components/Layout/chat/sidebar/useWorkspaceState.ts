"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import { useSocket } from "@/providers/socketProvider";
import { api } from "@/services/api";

export function useWorkspaceState() {
    const { user } = useAuth();
    const { currentWorkspaceId } = useChannel();
    const { workspaceUpdate } = useSocket();
    const [workspaceInitial, setWorkspaceInitial] = useState("W");
    const [workspaceId, setWorkspaceId] = useState<number | undefined>(undefined);
    const [workspaceName, setWorkspaceName] = useState<string | undefined>(undefined);
    const [workspaceAvatar, setWorkspaceAvatar] = useState<string | null>(null);
    const [isWorkspaceAdmin, setIsWorkspaceAdmin] = useState(false);
    const userId = user?.id != null ? Number(user.id) : null;

    useEffect(() => {
        const wsId = currentWorkspaceId ?? (typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null);
        if (!wsId) return;
        api.get(`/workspaces/${wsId}`).then((res: any) => {
            if (res?.ok && res?.workspace?.name) {
                setWorkspaceInitial(res.workspace.name.charAt(0).toUpperCase());
                setWorkspaceId(res.workspace.id);
                setWorkspaceName(res.workspace.name);
                setWorkspaceAvatar(res.workspace.avatar ?? null);
                const creatorId = res.workspace.creator?.id ?? res.workspace.creator_id;
                setIsWorkspaceAdmin(userId != null && Number(creatorId) === userId);
            }
        }).catch(() => { });
    }, [userId, currentWorkspaceId]);

    useEffect(() => {
        if (!workspaceUpdate || workspaceUpdate.workspace_id !== workspaceId) return;
        setWorkspaceName(workspaceUpdate.name);
        setWorkspaceInitial(workspaceUpdate.name.charAt(0).toUpperCase());
        setWorkspaceAvatar(workspaceUpdate.avatar);
    }, [workspaceUpdate, workspaceId]);

    return { workspaceInitial, workspaceId, workspaceName, workspaceAvatar, setWorkspaceName, setWorkspaceInitial, setWorkspaceAvatar, isWorkspaceAdmin, userId };
}
