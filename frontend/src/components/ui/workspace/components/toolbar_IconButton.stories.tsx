import type { Meta, StoryObj } from "@storybook/react";
import ToolbarIconButton from "./toolbar_IconButton";
import { faStar, faEllipsisV, faPlus } from "@fortawesome/free-solid-svg-icons";

const meta: Meta<typeof ToolbarIconButton> = {
    title: "components/ui/workspace/ToolbarIconButton",
    component: ToolbarIconButton,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-[#2b2d31] flex items-center gap-4">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof ToolbarIconButton>;

export const Star: Story = {
    args: { icon: faStar, onClick: () => { } },
};

export const More: Story = {
    args: { icon: faEllipsisV, onClick: () => { } },
};

export const Add: Story = {
    args: { icon: faPlus, children: "Add", onClick: () => { } },
};
