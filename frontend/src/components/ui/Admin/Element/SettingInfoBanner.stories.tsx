import type { Meta, StoryObj } from "@storybook/react";
import { InfoBanner } from "./AdminUI";

const meta: Meta<typeof InfoBanner> = {
  title: "Components/ui/admin/Element/Setting/InfoBanner",
  component: InfoBanner,
  tags: ["autodocs"],
  argTypes: {
    text: { control: "text" },
    linkText: { control: "text" },
    linkHref: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof InfoBanner>;

export const Authentication: Story = {
  args: {
    text: "Authentication configuration has moved to a ",
    linkText: "new page",
    linkHref: "/admin/sso-authentication",
  },
};
export const Security: Story = {
  args: {
    text: "Security settings have moved to a ",
    linkText: "new page",
    linkHref: "/admin/security",
  },
};
