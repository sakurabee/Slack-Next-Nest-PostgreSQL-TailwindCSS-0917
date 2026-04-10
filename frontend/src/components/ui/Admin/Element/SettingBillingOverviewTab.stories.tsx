import type { Meta, StoryObj } from "@storybook/react";
import { BillingOverviewTab } from "./BillingOverviewTab";

const meta: Meta<typeof BillingOverviewTab> = {
  title: "Components/ui/admin/Element/Setting/Billing/OverviewTab",
  component: BillingOverviewTab,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;

type Story = StoryObj<typeof BillingOverviewTab>;

export const FreePlan: Story = {};
