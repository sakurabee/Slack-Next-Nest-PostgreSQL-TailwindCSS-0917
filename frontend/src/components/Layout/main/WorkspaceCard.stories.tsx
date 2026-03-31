// DKH

import type { Meta, StoryObj } from "@storybook/react";
import { WorkspaceCard } from "./WorkspaceCard";

const meta: Meta<typeof WorkspaceCard> = {
  title: "components/Layout/Main/WorkspaceCard",
  component: WorkspaceCard,
};

export default meta;

type Story = StoryObj<typeof WorkspaceCard>;

export const Default: Story = {
  args: {
    workspace: {
      id: "1",
      name: "Midas Team",
      members: 24,
      image: "/workspace1.png",
      lastActive: "Active 2h ago",
    },
  },
};

export const LargeTeam: Story = {
  args: {
    workspace: {
      id: "2",
      name: "Enterprise Org",
      members: 1200,
      image: "/workspace2.png",
      lastActive: "Active just now",
    },
  },
};