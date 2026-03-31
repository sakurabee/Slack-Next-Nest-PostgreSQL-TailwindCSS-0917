// DKH

import type { Meta, StoryObj } from "@storybook/react";
import { MenubarSticky } from "./MenubarSticky";

const meta: Meta<typeof MenubarSticky> = {
  title: "components/Layout/Main/MenubarSticky",
  component: MenubarSticky,
};

export default meta;

type Story = StoryObj<typeof MenubarSticky>;

export const Default: Story = {};