import type { Meta, StoryObj } from "@storybook/react";
import { PermissionsAttachmentsTab } from "./PermissionsAttachmentsTab";

const meta: Meta<typeof PermissionsAttachmentsTab> = {
  title: "Components/ui/admin/Element/Setting/Permissions/AttachmentsTab",
  component: PermissionsAttachmentsTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof PermissionsAttachmentsTab>;

export const Default: Story = {};
