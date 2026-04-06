import type { Meta, StoryObj } from "@storybook/react";
import WsNav from "./WsNav";

const meta: Meta<typeof WsNav> = {
    title: "components/ui/workspace/WsNav",
    component: WsNav,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="bg-[#3a103e] w-full">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof WsNav>;

export const Default: Story = {};
