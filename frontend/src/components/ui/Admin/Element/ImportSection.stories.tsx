import type { Meta, StoryObj } from "@storybook/react";
import ImportSection from "./ImportSection";

const meta: Meta<typeof ImportSection> = {
  title: "components/ui/Admin/Element/ImportSection",
  component: ImportSection,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof ImportSection>;

// Default story: stacked import cards
export const Default: Story = {};

// Preview with page padding
export const PagePreview: Story = {
  render: () => (
    <div className="p-6 bg-gray-50 min-h-screen flex justify-center">
      <div className="w-full max-w-md">
        <ImportSection />
      </div>
    </div>
  ),
};

// Compact view (for admin panel)
export const Compact: Story = {
  render: () => (
    <div className="space-y-2 w-full max-w-sm">
      <ImportSection />
    </div>
  ),
};