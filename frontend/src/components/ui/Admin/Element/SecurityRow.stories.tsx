import type { Meta, StoryObj } from "@storybook/react";
import SecurityRow from "./SecurityRow";

const meta: Meta<typeof SecurityRow> = {
  title: "Components/ui/admin/element/SecurityRow",
  component: SecurityRow,
  tags: ["autodocs"],
  args: {
    label: "Two-factor authentication",
    status: "Not required",
    desc: "People can sign in with only their email and password.",
    action: "Edit",
  },
  argTypes: {
    label: {
      control: "text",
      description: "Label for the row (left section).",
    },
    status: {
      control: "text",
      description: "Optional status text (center section). Leave null to hide.",
    },
    desc: {
      control: "text",
      description: "Description text (center section).",
    },
    action: {
      control: "text",
      description: "Button label (right section).",
    },
  },
};

export default meta;

type Story = StoryObj<typeof SecurityRow>;

// Default story: full row with status and description
export const Default: Story = {};

// Story with no status
export const NoStatus: Story = {
  args: {
    status: null,
    desc: "This row has no status text, only a description.",
  },
};

// Custom action label
export const CustomAction: Story = {
  args: {
    action: "Update",
  },
};

// Multiple example variations
export const MultipleRows: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <SecurityRow
        label="Two-factor authentication"
        status="Required"
        desc="Users must enable 2FA to log in."
        action="Edit"
      />
      <SecurityRow
        label="Desktop session duration"
        status="Disabled"
        desc="People can stay logged in indefinitely on desktop apps."
        action="Change"
      />
      <SecurityRow
        label="Email notifications"
        status={null}
        desc="Notifications are sent to the primary email."
        action="Configure"
      />
    </div>
  ),
};