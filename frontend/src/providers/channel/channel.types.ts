export type ChannelMember = {
    id: number;
    name: string;
    email: string;
    display_name?: string | null;
    avatar?: string | null;
    status?: string;
};

export type Channel = {
    id: number;
    name: string;
    isDM: boolean;
    is_private?: boolean;
    is_member?: boolean;
    workspace_id?: number;
    members?: ChannelMember[];
    displayName: string;
    creator_id?: number;
    creator_name?: string | null;
    created_at?: string | null;
};

export type ApiChannel = {
    id: number;
    name: string;
    is_private?: boolean;
    is_member?: boolean;
    isDM: boolean;
    workspace_id?: number;
    members?: ChannelMember[];
    creator_id?: number;
    creator_name?: string | null;
    created_at?: string | null;
};

export type ChannelContextType = {
    channels: Channel[];
    currentChannel: number | null;
    currentChannelTitle: string | null;
    currentWorkspaceId: number | null;
    workspaceCreatorId: number | null;
    setCurrentChannel: (channel: number) => void;
    setCurrentWorkspaceId: (id: number) => void;
    refreshChannels: () => Promise<void>;
    peers: ChannelMember[];
    refreshPeers: () => Promise<void>;
};
