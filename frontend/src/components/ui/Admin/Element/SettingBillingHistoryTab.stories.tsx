import type { Meta, StoryObj } from "@storybook/react";
import { BillingHistoryTab } from "./BillingHistoryTab";

const meta: Meta<typeof BillingHistoryTab> = {
  title: "Components/ui/admin/Element/Setting/Billing/HistoryTab",
  component: BillingHistoryTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof BillingHistoryTab>;

export const Empty: Story = {};
