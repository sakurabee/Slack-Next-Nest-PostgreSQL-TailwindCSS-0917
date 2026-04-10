import type { Meta, StoryObj } from "@storybook/react";
import AuthList from "./AuthList";

const meta: Meta<typeof AuthList> = {
  title: "Components/ui/Admin/Element/AuthList",
  component: AuthList,
  tags: ["autodocs"],
  args: {
    label: "File downloads",
    lines: [
      "Allowed on desktop: Members can download files.",
      "Allowed on mobile: Members can download files.",
    ],
    action: "Edit",
  },
  argTypes: {
    label: {
      control: "text",
      description: "Left-side label",
    },
    lines: {
      control: "object",
      description: "List of bullet items",
    },
    action: {
      control: "text",
      description: "Button label",
    },
  },
};

export default meta;

type Story = StoryObj<typeof AuthList>;

export const Default: Story = {};

// Multiple rows (realistic admin UI)
export const MultipleRows: Story = {
  render: () => (
    <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
      <AuthList
        label="File downloads"
        lines={[
          "Allowed on desktop: Members can download files.",
          "Allowed on mobile: Members can download files.",
        ]}
        action="Edit"
      />
      <AuthList
        label="Session control"
        lines={[
          "Sessions do not expire automatically.",
          "Users remain logged in across devices.",
        ]}
        action="Update"
      />
      <AuthList
        label="Password policy"
        lines={[
          "Minimum length: 8 characters",
          "Requires special characters",
        ]}
        action="Configure"
      />
    </div>
  ),
};

// Empty list edge case
export const EmptyLines: Story = {
  args: {
    lines: [],
  },
};

// Long content stress test
export const LongContent: Story = {
  args: {
    lines: [
      "Allowed on desktop: Members can download files without restrictions across all supported environments.",
      "Allowed on mobile: Members can download files on mobile apps with full access to shared resources.",
      "Additional policy: Downloads are logged and monitored for compliance.",
    ],
  },
};