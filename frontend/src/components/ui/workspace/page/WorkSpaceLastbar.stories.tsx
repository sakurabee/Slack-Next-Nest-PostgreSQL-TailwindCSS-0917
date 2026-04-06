import type { Meta, StoryObj } from "@storybook/react";
import WorkSpaceLastbar from "./WorkSpaceLastbar";

const meta: Meta<typeof WorkSpaceLastbar> = {
    title: "components/ui/workspace/page/WorkSpaceLastbar",
    component: WorkSpaceLastbar,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof WorkSpaceLastbar>;

export const Default: Story = {};
