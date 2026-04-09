import type { Meta, StoryObj } from "@storybook/react";
import SecuritySettingsRow from "./SecuritySettingsRow";

const meta: Meta<typeof SecuritySettingsRow> = {
  title: "Components/ui/admin/element/SecuritySettingsRow",
  component: SecuritySettingsRow,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof SecuritySettingsRow>;

// Default story: shows all rows with realistic data
export const Default: Story = {};

// Story with custom wrapper for preview
export const PreviewInCard: Story = {
  render: () => (
    <div className="p-6 bg-gray-50 min-h-screen flex justify-center items-start">
      <SecuritySettingsRow />
    </div>
  ),
};

// Story demonstrating only the first two rows
export const PartialRows: Story = {
  render: () => (
    <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
      <SecuritySettingsRow />
    </div>
  ),
};