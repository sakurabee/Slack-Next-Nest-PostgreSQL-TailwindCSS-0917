import type { Meta, StoryObj } from "@storybook/react";
import { DmListItem } from "./DmListItem";

const mockPeer = {
    id: 1,
    name: "alice",
    display_name: "Alice Smith",
    email: "alice@example.com",
    avatar: null,
    status: "online",
};

const meta: Meta<typeof DmListItem> = {
    title: "components/ui/sidebarPanels/DMsPanel/DmListItem",
    component: DmListItem,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="w-72 bg-[#3b0f3c]">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof DmListItem>;

export const Default: Story = {
    args: {
        peer: mockPeer,
        preview: "Hey, are you free tomorrow?",
        time: "2:30 PM",
        unread: 0,
        onClick: () => { },
    },
};

export const WithUnread: Story = {
    args: {
        peer: { ...mockPeer, id: 2, display_name: "Bob Jones", status: "away" },
        preview: "Can you review my PR?",
        time: "Yesterday",
        unread: 3,
        onClick: () => { },
    },
};

export const Offline: Story = {
    args: {
        peer: { ...mockPeer, id: 3, display_name: "Carol White", status: "offline" },
        preview: "",
        time: "",
        unread: 0,
        onClick: () => { },
    },
};
