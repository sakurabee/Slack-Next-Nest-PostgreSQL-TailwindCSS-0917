import type { Meta, StoryObj } from "@storybook/react";
import MentionPicker from "./MentionPicker";

const mockUsers = [
    { id: 1, name: "alice", display_name: "Alice Smith", avatar: null, status: "online" },
    { id: 2, name: "bob", display_name: "Bob Jones", avatar: null, status: "away" },
    { id: 3, name: "carol", display_name: "Carol White", avatar: null, status: "offline" },
];

const meta: Meta<typeof MentionPicker> = {
    title: "components/ui/message/MentionPicker",
    component: MentionPicker,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="relative p-8 bg-white h-64 flex items-end">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof MentionPicker>;

export const Default: Story = {
    args: {
        query: "",
        users: mockUsers,
        onSelect: () => { },
        onClose: () => { },
        activeIndex: 0,
    },
};

export const Filtered: Story = {
    args: {
        query: "ali",
        users: mockUsers,
        onSelect: () => { },
        onClose: () => { },
        activeIndex: 0,
    },
};

export const NoResults: Story = {
    args: {
        query: "xyz",
        users: mockUsers,
        onSelect: () => { },
        onClose: () => { },
        activeIndex: -1,
    },
};
