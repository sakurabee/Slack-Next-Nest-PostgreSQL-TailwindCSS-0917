import type { Meta, StoryObj } from "@storybook/react";
import { InviteTabs } from "./InviteTabs";

const meta: Meta<typeof InviteTabs> = {
  title: "components/ui/Admin/element/InviteTabs",
  component: InviteTabs,
};

export default meta;

type Story = StoryObj<typeof InviteTabs>;

export const Default: Story = {
  args: {
    tabs: [
      { label: "Pending", value: "pending" },
      { label: "Accepted", value: "accepted" },
      { label: "Invite Links", value: "links" },
    ],
    defaultValue: "pending",
    searchPlaceholder: "Search pending invitations by email",
  },
};