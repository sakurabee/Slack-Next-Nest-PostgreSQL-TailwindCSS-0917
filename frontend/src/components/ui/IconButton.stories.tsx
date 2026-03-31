import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Search, Settings } from "lucide-react";
import IconButton from "./IconButton";

const meta: Meta<typeof IconButton> = {
  title: "components/ui/more/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
};

export default meta;

type Story = StoryObj<typeof IconButton>;

export const SearchIcon: Story = {
  args: {
    icon: <Search size={18} />,
    label: "Search",
    onClick: () => {},
  },
};

export const SettingsIcon: Story = {
  args: {
    icon: <Settings size={18} />,
    label: "Settings",
  },
};
