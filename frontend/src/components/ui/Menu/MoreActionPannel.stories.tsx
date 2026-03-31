import type { Meta, StoryObj } from "@storybook/react";
import MoreActionPannel from "./MoreActionPannel";


const meta: Meta<typeof MoreActionPannel> = {
    title: "components/ui/menu/MoreActionPannel",
    component: MoreActionPannel,
    tags: ["autodocs"],
};

export default meta;



type Story = StoryObj<typeof MoreActionPannel>;

export const Default: Story = {
    render: () => <MoreActionPannel />,
};