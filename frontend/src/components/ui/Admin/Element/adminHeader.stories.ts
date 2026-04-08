import type { Meta, StoryObj } from "@storybook/react";
import { InviteHeader } from "./adminHeader";

const meta: Meta<typeof InviteHeader> = {
  title: "components/ui/admin/element/InviteHeader",
  component: InviteHeader,
};

export default meta;

type Story = StoryObj<typeof InviteHeader>;

export const Default: Story = {};