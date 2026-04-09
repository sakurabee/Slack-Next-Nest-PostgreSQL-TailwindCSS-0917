import type { Meta, StoryObj } from "@storybook/react";
import SecurityActionButton from "./SecurityActionButton";

const meta: Meta<typeof SecurityActionButton> = {
  title: "Components/ui/admin/element/SecurityActionButton",
  component: SecurityActionButton,
  tags: ["autodocs"],
  args: {
    label: "Edit",
  },
  argTypes: {
    onClick: { action: "clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof SecurityActionButton>;

export const Default: Story = {};

export const CustomLabel: Story = {
  args: {
    label: "Save Changes",
  },
};

export const DisabledStyle: Story = {
  render: (args) => (
    <SecurityActionButton
      {...args}
      onClick={() => {}}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "Simulates a non-interactive button (no hover effect).",
      },
    },
  },
};

export const WithClickHandler: Story = {
  args: {
    label: "Click Me",
    onClick: () => alert("Button clicked!"),
  },
};