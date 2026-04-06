import type { Meta, StoryObj } from "@storybook/react";
import { MembersTab } from "./MembersTab";

const mockMembers = [
    { id: 1, name: "alice", display_name: "Alice Smith", avatar: null, status: "online", email: "alice@example.com" },
    { id: 2, name: "bob", display_name: "Bob Jones", avatar: null, status: "away", email: "bob@example.com" },
    { id: 3, name: "carol", display_name: "Carol White", avatar: null, status: "offline", email: "carol@example.com" },
];

const meta: Meta<typeof MembersTab> = {
    title: "components/ui/channelInfo/MembersTab",
    component: MembersTab,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-6 bg-gray-50 max-w-lg">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof MembersTab>;

export const Default: Story = {
    args: {
        members: mockMembers,
        membersLoading: false,
        memberSearch: "",
        setMemberSearch: () => { },
        isManager: false,
        selfId: 1,
        creatorId: 1,
        showAddPeople: false,
        setShowAddPeople: () => { },
        addQuery: "",
        setAddQuery: () => { },
        addablePeers: [],
        addLoading: false,
        removeLoadingId: null,
        onAddMember: () => { },
        onRemoveMember: () => { },
    },
};

export const AsManager: Story = {
    args: {
        ...Default.args,
        isManager: true,
        selfId: 1,
    },
};

export const Loading: Story = {
    args: {
        ...Default.args,
        membersLoading: true,
        members: [],
    },
};
