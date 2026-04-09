import type { Meta, StoryObj } from "@storybook/react";
import SecurityRowContent from "./SecurityRowContent";

const meta: Meta<typeof SecurityRowContent> = {
  title: "components/ui/admin/element/SecurityRowContent",
  component: SecurityRowContent,
  tags: ["autodocs"],
  args: {
    status: "Active",
    desc: "This is a description of the security setting.",
  },
  argTypes: {
    status: {
      control: "text",
      description: "Optional status text. Pass null or leave empty to hide.",
    },
    desc: {
      control: "text",
      description: "Description text for the row content.",
    },
  },
};

export default meta;

type Story = StoryObj<typeof SecurityRowContent>;

// Default story: shows status and description
export const Default: Story = {};

// Story with no status
export const NoStatus: Story = {
  args: {
    status: null,
    desc: "This row has no status text, only a description.",
  },
};

// Custom description
export const CustomDescription: Story = {
  args: {
    status: "Disabled",
    desc: "The security feature is currently disabled.",
  },
};