import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";
import { FiPlus } from "react-icons/fi";

const meta: Meta<typeof Button> = {
  title: "Components/ui/admin/Element/SlackButton",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    loading: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
    onClick: { action: "clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: "Invite People",
  },
};

export const WithIcon: Story = {
  args: {
    children: "Invite People",
    // icon: <FiPlus />,
  },
};

export const Loading: Story = {
  args: {
    children: "Inviting...",
    loading: true,
  },
};

export const Disabled: Story = {
  args: {
    children: "Invite People",
    disabled: true,
  },
};