import type { Meta, StoryObj } from "@storybook/react";
import { TemplateSidebar, TemplateSidebar1 } from "./WorkSpaceInfo";

const meta: Meta<typeof TemplateSidebar> = {
    title: "components/ui/workspace/WorkSpaceInfo",
    component: TemplateSidebar,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-4 bg-white max-w-lg border border-gray-200 rounded-xl">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof TemplateSidebar>;

export const Templates: Story = {
    args: { workspaceName: "My Workspace" },
};

export const AIFeatures: StoryObj<typeof TemplateSidebar1> = {
    render: () => <TemplateSidebar1 workspaceName="My Workspace" />,
};
