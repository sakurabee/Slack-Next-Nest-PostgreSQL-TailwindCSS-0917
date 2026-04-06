import type { Meta, StoryObj } from "@storybook/react";
import EditWorkspaceModal from "./EditWorkspaceModal";

const meta: Meta<typeof EditWorkspaceModal> = {
    title: "components/ui/admin/EditWorkspaceModal",
    component: EditWorkspaceModal,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof EditWorkspaceModal>;

export const Open: Story = {
    args: {
        open: true,
        onClose: () => { },
        workspaceId: 1,
        workspaceName: "My Workspace",
        workspaceAvatar: null,
        onUpdated: () => { },
        onDeleted: () => { },
    },
};

export const Closed: Story = {
    args: {
        open: false,
        onClose: () => { },
        workspaceId: 1,
        workspaceName: "My Workspace",
        workspaceAvatar: null,
        onUpdated: () => { },
        onDeleted: () => { },
    },
};
