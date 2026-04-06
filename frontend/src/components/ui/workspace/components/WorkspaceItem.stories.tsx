import type { Meta, StoryObj } from "@storybook/react";
import WorkspaceItem from "./WorkspaceItem";

const meta: Meta<typeof WorkspaceItem> = {
    title: "components/ui/workspace/WorkspaceItem",
    component: WorkspaceItem,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-4 bg-white max-w-xl border border-gray-200 rounded-xl">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof WorkspaceItem>;

export const Default: Story = {
    args: {
        name: "My Workspace",
        members: 12,
    },
};

export const NoMembers: Story = {
    args: {
        name: "New Workspace",
        members: 0,
    },
};

export const WithLastActive: Story = {
    args: {
        name: "Team Alpha",
        members: 25,
        showLastActive: true,
    },
};
