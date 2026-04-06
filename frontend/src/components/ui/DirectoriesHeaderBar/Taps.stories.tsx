import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from "./Taps";

const meta: Meta<typeof Tabs> = {
    title: "components/ui/directoriesHeaderBar/Tabs",
    component: Tabs,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-4 bg-white">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
    args: {
        defaultValue: "members",
        children: (
            <div className="flex gap-2 p-2 border border-gray-200 rounded">
                <span className="text-sm text-gray-500">Tab content renders here via children</span>
            </div>
        ),
    },
};
