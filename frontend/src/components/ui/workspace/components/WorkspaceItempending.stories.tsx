import type { Meta, StoryObj } from "@storybook/react";
import WorkspaceItempending from "./WorkspaceItempending";

const meta: Meta<typeof WorkspaceItempending> = {
    title: "components/ui/workspace/WorkspaceItempending",
    component: WorkspaceItempending,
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
type Story = StoryObj<typeof WorkspaceItempending>;

export const Default: Story = {
    args: {
        name: "Pending Workspace",
        members: 8,
    },
};
