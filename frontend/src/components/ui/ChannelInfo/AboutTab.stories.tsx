import type { Meta, StoryObj } from "@storybook/react";
import { AboutTab } from "./AboutTab";

const meta: Meta<typeof AboutTab> = {
    title: "components/ui/channelInfo/AboutTab",
    component: AboutTab,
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
type Story = StoryObj<typeof AboutTab>;

export const Default: Story = {
    args: {
        channelId: "C01234567",
        resolvedCreatorName: "Alice Smith",
        resolvedCreatedDate: "January 15, 2024",
    },
};
