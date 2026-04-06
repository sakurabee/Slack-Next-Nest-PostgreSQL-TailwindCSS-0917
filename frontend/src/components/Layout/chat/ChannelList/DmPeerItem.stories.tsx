import type { Meta, StoryObj } from "@storybook/react";
import { DmPeerItem } from "./DmPeerItem";
import { UserStatusProvider } from "@/providers/userStatusContext";

const mockPeer = {
    id: 1,
    name: "alice",
    display_name: "Alice Smith",
    avatar: null,
    status: "online",
    email: "alice@example.com",
};

const meta: Meta<typeof DmPeerItem> = {
    title: "components/layout/chat/ChannelList/DmPeerItem",
    component: DmPeerItem,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <UserStatusProvider>
                <div className="w-64 bg-[#3f0e40] text-white p-2">
                    <Story />
                </div>
            </UserStatusProvider>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof DmPeerItem>;

export const Default: Story = {
    args: {
        peer: mockPeer,
        isActive: false,
        unread: 0,
        onClick: () => { },
    },
};

export const Active: Story = {
    args: {
        peer: mockPeer,
        isActive: true,
        unread: 0,
        onClick: () => { },
    },
};

export const WithUnread: Story = {
    args: {
        peer: { ...mockPeer, id: 2, display_name: "Bob Jones" },
        isActive: false,
        unread: 5,
        onClick: () => { },
    },
};
