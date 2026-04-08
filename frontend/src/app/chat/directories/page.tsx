"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import { api } from "@/services/api";
import { usePanel } from "@/providers/panelProvider";
import { useMessage } from "@/hooks/useMessage";
import { DirectoriesHeader } from "./components/DirectoriesHeader";
import { PeopleTab } from "./components/PeopleTab";
import { ChannelsTab } from "./components/ChannelsTab";
import { GroupsTab } from "./components/GroupsTab";
import { ExternalTab } from "./components/ExternalTab";
import { InvitationsTab } from "./components/InvitationsTab";

type WorkspaceUser = { id: number; name: string; display_name?: string | null; avatar?: string | null; status?: string | null; email: string; title?: string | null };
type Tab = "people" | "channels" | "groups" | "external" | "invitations";

export default function DirectoriesPage() {
    const [tab, setTab] = useState<Tab>("people");
    const [users, setUsers] = useState<WorkspaceUser[]>([]);
    const [usersLoading, setUsersLoading] = useState(false);
    const [peopleSearch, setPeopleSearch] = useState("");
    const { user: self } = useAuth();
    const { channels, currentWorkspaceId } = useChannel();
    const { openProfile } = usePanel();
    const { closeThread } = useMessage();
    const selfId = self?.id != null ? Number(self.id) : null;

    useEffect(() => {
        if (tab !== "people") return;
        const wsId = currentWorkspaceId ?? (typeof window !== "undefined" ? Number(localStorage.getItem("currentWorkspaceId")) || null : null);
        if (!wsId) return;
        setUsersLoading(true);
        api.get<{ ok: boolean; members: WorkspaceUser[] }>(`/workspaces/${wsId}/members`)
            .then((res) => {
                const list = Array.isArray(res?.members) ? res.members : [];
                if (self && !list.some((u) => u.id === selfId)) {
                    setUsers([{ id: Number(self.id), name: self.name ?? '', display_name: self.display_name ?? null, avatar: self.avatar ?? null, status: self.status ?? null, email: self.email, title: null }, ...list]);
                } else { setUsers(list); }
            })
            .catch(console.error)
            .finally(() => setUsersLoading(false));
    }, [tab, selfId, currentWorkspaceId]);

    const publicChannels = channels
        .filter((c) => !c.isDM && !(c.is_private ?? false))
        .map((c) => ({
            id: c.id,
            displayName: c.displayName,
            members: c.members,
            isDM: c.isDM ?? false,
            is_private: c.is_private ?? false, 
        }));

    return (
        <div className="flex flex-col h-full overflow-y-auto bg-white ">
            <DirectoriesHeader tab={tab} setTab={setTab} />
            <div className="flex-1">
                {tab === "people" && <PeopleTab users={users} loading={usersLoading} selfId={selfId} search={peopleSearch} setSearch={setPeopleSearch} onClickSelf={() => { closeThread(); openProfile(); }} />}
                {tab === "channels" && <ChannelsTab channels={publicChannels} />}
                {tab === "groups" && <GroupsTab />}
                {tab === "external" && <ExternalTab />}
                {tab === "invitations" && <InvitationsTab />}
            </div>
        </div>
    );
}
