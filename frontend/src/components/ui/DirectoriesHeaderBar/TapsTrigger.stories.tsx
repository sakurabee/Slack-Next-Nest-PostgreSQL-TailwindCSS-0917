import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from "./Taps";
import { TabsTrigger } from "./TapsTrigger";

const meta: Meta<typeof TabsTrigger> = {
    title: "components/ui/directoriesHeaderBar/TabsTrigger",
    component: TabsTrigger,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <Tabs defaultValue="members">
                <div className="flex gap-4 p-4 bg-white border-b border-gray-200">
                    <Story />
                </div>
            </Tabs>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof TabsTrigger>;

export const Members: Story = {
    args: {
        value: "members",
        children: "Members",
    },
};

export const Channels: Story = {
    args: {
        value: "channels",
        children: "Channels",
    },
};
