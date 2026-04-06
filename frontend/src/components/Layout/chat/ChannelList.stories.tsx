import type { Meta, StoryObj } from "@storybook/react";
import ChannelList from "./ChannelList";

const mockChannels = [
    { id: 1, displayName: "general", isDM: false, is_member: true, is_private: false },
    { id: 2, displayName: "random", isDM: false, is_member: true, is_private: false },
    { id: 3, displayName: "secret-team", isDM: false, is_member: false, is_private: true },
];

const meta: Meta<typeof ChannelList> = {
    title: "components/layout/chat/ChannelList",
    component: ChannelList,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="w-64 bg-[#3f0e40] text-white p-2 text-sm">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof ChannelList>;

export const Channels: Story = {
    args: {
        type: "Channel",
        channels: mockChannels,
        onPlusClick: () => { },
    },
};

export const DirectMessages: Story = {
    args: {
        type: "DirectMsg",
        channels: [],
        dmPeers: [
            { id: 1, name: "alice", display_name: "Alice Smith", avatar: null, status: "online", email: "alice@example.com" },
            { id: 2, name: "bob", display_name: "Bob Jones", avatar: null, status: "away", email: "bob@example.com" },
        ],
        peerChannelMap: { 1: 10, 2: 11 },
        onStartDmClick: () => { },
        onOpenDmWithPeer: () => { },
    },
};
