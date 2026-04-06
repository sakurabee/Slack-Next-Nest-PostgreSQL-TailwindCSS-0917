import type { Meta, StoryObj } from "@storybook/react";
import WorkspaceList from "./WorkspaceList";

const meta: Meta<typeof WorkspaceList> = {
    title: "components/ui/workspace/WorkspaceList",
    component: WorkspaceList,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="bg-white max-w-2xl border border-gray-200 rounded-xl">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof WorkspaceList>;

export const Default: Story = {};
