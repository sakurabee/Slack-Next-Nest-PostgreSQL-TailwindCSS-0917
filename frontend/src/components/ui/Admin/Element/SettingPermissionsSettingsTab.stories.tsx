import type { Meta, StoryObj } from "@storybook/react";
import { PermissionsSettingsTab } from "./PermissionsSettingsTab";

const meta: Meta<typeof PermissionsSettingsTab> = {
  title: "Components/ui/admin/Element/Setting/Permissions/SettingsTab",
  component: PermissionsSettingsTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof PermissionsSettingsTab>;

export const Default: Story = {};
