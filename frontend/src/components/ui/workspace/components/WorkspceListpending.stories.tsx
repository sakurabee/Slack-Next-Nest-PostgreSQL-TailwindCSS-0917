import type { Meta, StoryObj } from "@storybook/react";
import WorkspaceListpending from "./WorkspceListpending";

const meta: Meta<typeof WorkspaceListpending> = {
    title: "components/ui/workspace/WorkspaceListpending",
    component: WorkspaceListpending,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="bg-white max-w-xl border border-gray-200 rounded-xl">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof WorkspaceListpending>;

export const Default: Story = {};
