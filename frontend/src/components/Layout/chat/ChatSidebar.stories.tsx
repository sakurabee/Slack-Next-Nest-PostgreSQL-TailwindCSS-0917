

// @author: jjs

import type { Meta, StoryObj } from "@storybook/react";
import WorkspaceSidebar from "./ChatSidebar";

// 1. Meta configuration
const meta: Meta<typeof WorkspaceSidebar> = {
  title: "components/Layout/chat/ChatSidebar",
  component: WorkspaceSidebar,
  tags: ["autodocs"],
} satisfies Meta<typeof WorkspaceSidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
                                                                                                                                                                                                                                                                                                                                                                                                                                        