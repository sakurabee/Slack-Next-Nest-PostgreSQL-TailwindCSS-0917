import type { Meta, StoryObj } from "@storybook/react";
import MoreIconButton from "./MoreIconButton ";

const meta: Meta<typeof MoreIconButton> = {
    title: "components/ui/MoreIconButton",
    component: MoreIconButton,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-white flex items-center gap-4">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof MoreIconButton>;

export const WithIcon: Story = {
    args: {
        icon: <span>⋯</span>,
        label: "More",
        onClick: () => { },
    },
};

export const IconOnly: Story = {
    args: {
        icon: <span>+</span>,
        onClick: () => { },
    },
};
