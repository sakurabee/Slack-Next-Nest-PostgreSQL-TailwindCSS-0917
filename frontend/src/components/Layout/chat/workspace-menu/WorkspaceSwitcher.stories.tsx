import type { Meta, StoryObj } from "@storybook/react";
import { WorkspaceSwitcher } from "./WorkspaceSwitcher";

const mockWorkspaces = [
    { id: 1, name: "Acme Corp", avatar: null, creator_email: "admin@acme.com" },
    { id: 2, name: "Side Project", avatar: null, creator_email: "me@example.com" },
];

const meta: Meta<typeof WorkspaceSwitcher> = {
    title: "components/layout/chat/workspace-menu/WorkspaceSwitcher",
    component: WorkspaceSwitcher,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-4 bg-white max-w-xs border border-gray-200 rounded-xl shadow-lg">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof WorkspaceSwitcher>;

export const Default: Story = {
    args: {
        otherWorkspaces: mockWorkspaces,
        onSwitch: () => { },
        onClose: () => { },
    },
};

export const Empty: Story = {
    args: {
        otherWorkspaces: [],
        onSwitch: () => { },
        onClose: () => { },
    },
};
