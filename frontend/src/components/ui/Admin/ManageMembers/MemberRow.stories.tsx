import type { Meta, StoryObj } from "@storybook/react";
import { MemberRow } from "./MemberRow";

const baseMember = {
    id: 1,
    name: "alice",
    display_name: "Alice Smith",
    email: "alice@example.com",
    avatar: null,
    restriction_flags: 0,
    suspended_until: null,
};

const meta: Meta<typeof MemberRow> = {
    title: "components/ui/admin/ManageMembers/MemberRow",
    component: MemberRow,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-4 bg-white max-w-2xl">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof MemberRow>;

export const Default: Story = {
    args: {
        member: baseMember,
        actionLoading: false,
        onRestrict: () => { },
        onLiftAll: () => { },
        onRemove: () => { },
    },
};

export const Restricted: Story = {
    args: {
        member: { ...baseMember, restriction_flags: 1, suspended_until: new Date(Date.now() + 86400000).toISOString() },
        actionLoading: false,
        onRestrict: () => { },
        onLiftAll: () => { },
        onRemove: () => { },
    },
};
