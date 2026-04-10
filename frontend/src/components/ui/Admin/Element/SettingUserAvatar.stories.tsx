import type { Meta, StoryObj } from "@storybook/react";
import { UserAvatar } from "./AdminUI";

const meta: Meta<typeof UserAvatar> = {
  title: "Components/ui/admin/Element/Setting/UserAvatar",
  component: UserAvatar,
  tags: ["autodocs"],
  argTypes: {
    name: { control: "text" },
    size: { control: "number" },
    src: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof UserAvatar>;

export const InitialsSmall: Story = {
  args: { name: "mishabonk0206", size: 28 },
};
export const InitialsMedium: Story = {
  args: { name: "mishabonk0206", size: 40 },
};
export const InitialsLarge: Story = {
  args: { name: "JP", size: 72 },
};
export const WithImage: Story = {
  args: { name: "Marcel", src: "/setting_avatar.png", size: 40 },
};
