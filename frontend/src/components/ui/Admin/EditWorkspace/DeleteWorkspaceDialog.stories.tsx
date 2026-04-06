import type { Meta, StoryObj } from "@storybook/react";
import { DeleteWorkspaceDialog } from "./DeleteWorkspaceDialog";

const meta: Meta<typeof DeleteWorkspaceDialog> = {
    title: "components/ui/admin/EditWorkspace/DeleteWorkspaceDialog",
    component: DeleteWorkspaceDialog,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof DeleteWorkspaceDialog>;

export const Default: Story = {
    args: {
        workspaceName: "Acme Corp",
        deleting: false,
        onConfirm: () => { },
        onCancel: () => { },
    },
};

export const Deleting: Story = {
    args: {
        workspaceName: "Acme Corp",
        deleting: true,
        onConfirm: () => { },
        onCancel: () => { },
    },
};
