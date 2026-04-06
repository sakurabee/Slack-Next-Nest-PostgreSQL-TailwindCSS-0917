import type { Meta, StoryObj } from "@storybook/react";
import MentionHoverCard from "./MentionHoverCard";

const mockUser = {
    id: 1,
    name: "alice",
    display_name: "Alice Smith",
    avatar: null,
    status: "online",
};

const mockRect = {
    top: 300,
    left: 100,
    bottom: 320,
    right: 200,
    width: 100,
    height: 20,
    x: 100,
    y: 300,
    toJSON: () => { },
} as DOMRect;

const meta: Meta<typeof MentionHoverCard> = {
    title: "components/ui/message/MentionHoverCard",
    component: MentionHoverCard,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
    decorators: [
        (Story) => (
            <div className="relative h-screen bg-white p-8">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof MentionHoverCard>;

export const Online: Story = {
    args: {
        user: mockUser,
        anchorRect: mockRect,
        onMouseLeave: () => { },
        onMouseEnter: () => { },
        onViewProfile: () => { },
        onClose: () => { },
    },
};

export const Away: Story = {
    args: {
        user: { ...mockUser, status: "away", display_name: "Bob Jones" },
        anchorRect: mockRect,
        onMouseLeave: () => { },
        onMouseEnter: () => { },
        onViewProfile: () => { },
        onClose: () => { },
    },
};

export const Offline: Story = {
    args: {
        user: { ...mockUser, status: "offline", display_name: "Carol White" },
        anchorRect: mockRect,
        onMouseLeave: () => { },
        onMouseEnter: () => { },
        onViewProfile: () => { },
        onClose: () => { },
    },
};
