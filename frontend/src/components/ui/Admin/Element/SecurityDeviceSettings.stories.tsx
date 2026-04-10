import type { Meta, StoryObj } from "@storybook/react";
import SecurityDeviceSettings from "./SecurityDeviceSettings";

const meta: Meta<typeof SecurityDeviceSettings> = {
  title: "Components/ui/admin/element/SecurityDeviceSettings",
  component: SecurityDeviceSettings,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof SecurityDeviceSettings>;

// Default story (realistic UI)
export const Default: Story = {};

// Wrapped in page-like background (recommended for UI review)
export const InPageContext: Story = {
  render: () => (
    <div className="p-6 bg-gray-50 min-h-screen flex justify-center items-start">
      <div className="w-full max-w-3xl">
        <SecurityDeviceSettings />
      </div>
    </div>
  ),
};

// Multiple sections example (scalable enterprise scenario)
export const MultipleSections: Story = {
  render: () => (
    <div className="p-6 bg-gray-50 min-h-screen space-y-6">
      <div className="max-w-3xl mx-auto">
        <SecurityDeviceSettings />
      </div>

      <div className="max-w-3xl mx-auto">
        <SecurityDeviceSettings />
      </div>
    </div>
  ),
};