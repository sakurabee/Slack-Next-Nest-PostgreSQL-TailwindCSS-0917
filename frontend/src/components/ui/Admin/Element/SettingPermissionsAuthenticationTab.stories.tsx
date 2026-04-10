import type { Meta, StoryObj } from "@storybook/react";
import { PermissionsAuthenticationTab } from "./PermissionsAuthenticationTab";

const meta: Meta<typeof PermissionsAuthenticationTab> = {
  title: "Components/ui/admin/Element/Setting/Permissions/AuthenticationTab",
  component: PermissionsAuthenticationTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof PermissionsAuthenticationTab>;

export const Default: Story = {};
