import type { Meta, StoryObj } from "@storybook/react";
import WsIconBar from "./WsIconBar";

const meta: Meta<typeof WsIconBar> = {
    title: "components/ui/workspace/WsIconBar",
    component: WsIconBar,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="h-screen bg-[#3a103e] flex">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof WsIconBar>;

export const Default: Story = {};
