import type { Meta, StoryObj } from "@storybook/react";
import { CanvasDropdown } from "./CanvasDropdown";

const meta: Meta<typeof CanvasDropdown> = {
    title: "components/ui/channel/ChannelBar/CanvasDropdown",
    component: CanvasDropdown,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="relative p-8 bg-white h-40">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof CanvasDropdown>;

export const Default: Story = {
    args: {
        onClose: () => { },
    },
};
