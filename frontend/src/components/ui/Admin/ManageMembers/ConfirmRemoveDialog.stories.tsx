import type { Meta, StoryObj } from "@storybook/react";
import { ConfirmRemoveDialog } from "./ConfirmRemoveDialog";

const mockMember = {
    id: 1,
    name: "alice",
    display_name: "Alice Smith",
    email: "alice@example.com",
    avatar: null,
    restriction_flags: 0,
    suspended_until: null,
};

const meta: Meta<typeof ConfirmRemoveDialog> = {
    title: "components/ui/admin/ManageMembers/ConfirmRemoveDialog",
    component: ConfirmRemoveDialog,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof ConfirmRemoveDialog>;

export const Default: Story = {
    args: {
        member: mockMember,
        workspaceName: "Acme Corp",
        actionLoading: false,
        onConfirm: () => { },
        onCancel: () => { },
    },
};

export const Removing: Story = {
    args: {
        ...Default.args,
        actionLoading: true,
    },
};
