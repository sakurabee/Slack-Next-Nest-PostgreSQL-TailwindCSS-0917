import type { Meta, StoryObj } from "@storybook/react";
import { AdminHeader } from "./AdminHeader";
import { FiPlus } from "react-icons/fi";

const meta: Meta<typeof AdminHeader> = {
  title: "components/ui/admin/element/AdminHeader",
  component: AdminHeader,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    linkText: { control: "text" },
    buttonLabel: { control: "text" },
    onButtonClick: { action: "button clicked" },
    onLinkClick: { action: "link clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof AdminHeader>;

export const Default: Story = {
  args: {
    title: "Invite people",
    description: "Add teammates to your workspace.",
    linkText: "Learn more",
    buttonLabel: "Invite People",
    // buttonIcon: <FiPlus />,
  },
};

export const NoLink: Story = {
  args: {
    title: "Invite people",
    description: "Add teammates to your workspace.",
    buttonLabel: "Invite People",
    // buttonIcon: <FiPlus />,
  },
};

export const LongText: Story = {
  args: {
    title: "Invite your team to collaborate",
    description:
      "Invite others to join your workspace. You can also allow members to sign up using your company’s email domain.",
    linkText: "Setup your email domain",
    buttonLabel: "Invite People",
    // buttonIcon: <FiPlus />,
  },
};