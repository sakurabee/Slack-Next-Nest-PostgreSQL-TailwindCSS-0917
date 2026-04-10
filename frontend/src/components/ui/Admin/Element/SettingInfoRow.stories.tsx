import type { Meta, StoryObj } from "@storybook/react";
import { InfoRow } from "./AdminUI";

const meta: Meta<typeof InfoRow> = {
  title: "Components/ui/admin/Element/Setting/InfoRow",
  component: InfoRow,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof InfoRow>;

export const PlanType: Story = {
  args: { label: "Plan type", children: "Free" },
};
export const DateCreated: Story = {
  args: { label: "Date created", children: "April 8th, 2026" },
};
export const WithLink: Story = {
  render: () => (
    <div className="w-96">
      <InfoRow label="Terms of Service">
        <a href="#" className="text-blue-600 hover:underline">Review</a>
      </InfoRow>
    </div>
  ),
};
export const MultipleRows: Story = {
  render: () => (
    <div className="w-96">
      <InfoRow label="Plan type">Free</InfoRow>
      <InfoRow label="Date created">April 8th, 2026</InfoRow>
      <InfoRow label="Terms of Service">
        <a href="#" className="text-blue-600 hover:underline">Review</a>
      </InfoRow>
    </div>
  ),
};
