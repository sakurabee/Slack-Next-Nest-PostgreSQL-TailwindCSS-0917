import type { Meta, StoryObj } from "@storybook/react";
import DirectoriesProfilePanel from "./DirectoriesProfilePanel";

const meta: Meta<typeof DirectoriesProfilePanel> = {
  title: "Components/ui/workspace/DirectoriesProfilePanel",
  component: DirectoriesProfilePanel,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof DirectoriesProfilePanel>;

export const Default: Story = {
  args: {
    name: "3-JSJ",
    imageUrl: "/profile-panel.png",
    isOnline: true,
  },
};

export const Offline: Story = {
  args: {
    name: "3-JSJ",
    imageUrl: "/profile-panel.png",
    isOnline: false,
  },
};