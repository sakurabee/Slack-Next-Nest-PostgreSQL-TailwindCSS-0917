import type { Meta, StoryObj } from "@storybook/react";
import AdminToolsPanel from "./AdminToolsPanel";

const meta: Meta<typeof AdminToolsPanel> = {
    title: "components/ui/admin/AdminToolsPanel",
    component: AdminToolsPanel,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-gray-100">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof AdminToolsPanel>;

export const Default: Story = {
    args: {
        onManageMembers: () => { },
        onEditWorkspace: () => { },
    },
};
