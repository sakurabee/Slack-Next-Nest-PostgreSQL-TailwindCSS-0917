import type { Meta, StoryObj } from "@storybook/react";
import { RestrictDialog } from "./RestrictDialog";

const mockMember = {
    id: 1,
    name: "alice",
    display_name: "Alice Smith",
    email: "alice@example.com",
    avatar: null,
    restriction_flags: 0,
    suspended_until: null,
};

const meta: Meta<typeof RestrictDialog> = {
    title: "components/ui/admin/ManageMembers/RestrictDialog",
    component: RestrictDialog,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof RestrictDialog>;

export const Default: Story = {
    args: {
        member: mockMember,
        initialFlags: 0,
        actionLoading: false,
        onSave: () => { },
        onCancel: () => { },
    },
};

export const WithRestrictions: Story = {
    args: {
        member: mockMember,
        initialFlags: 1,
        actionLoading: false,
        onSave: () => { },
        onCancel: () => { },
    },
};
