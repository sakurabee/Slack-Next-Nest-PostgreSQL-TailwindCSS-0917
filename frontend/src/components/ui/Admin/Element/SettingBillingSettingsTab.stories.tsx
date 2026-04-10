import type { Meta, StoryObj } from "@storybook/react";
import { BillingSettingsTab } from "./BillingSettingsTab";

const meta: Meta<typeof BillingSettingsTab> = {
  title: "Components/ui/admin/Element/Setting/Billing/SettingsTab",
  component: BillingSettingsTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof BillingSettingsTab>;

export const Default: Story = {};
