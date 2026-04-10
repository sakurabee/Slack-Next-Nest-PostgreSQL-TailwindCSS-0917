import type { Meta, StoryObj } from "@storybook/react";
import ExportSection from "./ExportSection";

const meta: Meta<typeof ExportSection> = {
  title: "components/ui/Admin/Element/ExportSection",
  component: ExportSection,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof ExportSection>;

// Default story: renders the full export section
export const Default: Story = {};

// Page preview: wrapped in a container with padding
export const PagePreview: Story = {
  render: () => (
    <div className="p-6 bg-gray-50 min-h-screen flex justify-center">
      <div className="w-full max-w-2xl">
        <ExportSection />
      </div>
    </div>
  ),
};

// Compact view: smaller width for admin panels
export const Compact: Story = {
  render: () => (
    <div className="p-4 w-full max-w-md border rounded-lg bg-white">
      <ExportSection />
    </div>
  ),
};