import type { Meta, StoryObj } from "@storybook/react";
import ManageMembersModal from "./ManageMembersModal";

const meta: Meta<typeof ManageMembersModal> = {
    title: "components/ui/admin/ManageMembersModal",
    component: ManageMembersModal,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof ManageMembersModal>;

export const Open: Story = {
    args: {
        open: true,
        onClose: () => { },
        workspaceId: 1,
        workspaceName: "My Workspace",
        currentUserId: 99,
    },
};

export const Closed: Story = {
    args: {
        open: false,
        onClose: () => { },
        workspaceId: 1,
        workspaceName: "My Workspace",
        currentUserId: 99,
    },
};
