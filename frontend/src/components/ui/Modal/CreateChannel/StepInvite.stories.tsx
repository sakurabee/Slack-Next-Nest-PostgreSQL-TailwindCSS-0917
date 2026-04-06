import type { Meta, StoryObj } from "@storybook/react";
import { StepInvite } from "./StepInvite";

const mockMembers = [
    { id: 1, name: "alice", display_name: "Alice Smith", email: "alice@example.com", avatar: null, status: "online" },
    { id: 2, name: "bob", display_name: "Bob Jones", email: "bob@example.com", avatar: null, status: "away" },
    { id: 3, name: "carol", display_name: "Carol White", email: "carol@example.com", avatar: null, status: "offline" },
];

const meta: Meta<typeof StepInvite> = {
    title: "components/ui/modal/CreateChannel/StepInvite",
    component: StepInvite,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-white max-w-md">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof StepInvite>;

export const Empty: Story = {
    args: {
        allMembers: mockMembers,
        membersError: false,
        selected: [],
        onToggle: () => { },
    },
};

export const WithSelected: Story = {
    args: {
        allMembers: mockMembers,
        membersError: false,
        selected: [mockMembers[0]],
        onToggle: () => { },
    },
};

export const WithError: Story = {
    args: {
        allMembers: [],
        membersError: true,
        selected: [],
        onToggle: () => { },
    },
};
