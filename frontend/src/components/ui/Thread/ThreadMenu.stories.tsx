import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { ThreadMenu } from "./ThreadMenu";

const meta: Meta<typeof ThreadMenu> = {
  title: "components/ui/thread/ThreadMenu",
  component: ThreadMenu,
};

export default meta;

type Story = StoryObj<typeof ThreadMenu>;

const Template = (args: any) => {
  const [open, setOpen] = useState(true);
  return open ? <ThreadMenu {...args} setMenu={setOpen} /> : <div>Closed</div>;
};

// 🔹 Stories = just data
export const Default: Story = {
  render: Template,
};

export const Minimal: Story = {
  render: Template,
  args: {
    items: [{ label: "Only item" }],
  },
};

export const WithIcons: Story = {
  render: Template,
  args: {
    items: [
      {
        label: "Split view",
        icons: "/images/split.svg",
        selectImg: "/images/split-white.svg",
      },
    ],
  },
};
export const SlackLikeMenu = () => {
  const [open, setOpen] = useState(true);

  return (
    <div className="h-[200px] relative">
      <ThreadMenu setMenu={setOpen} />
    </div>
  );
};

export const PowerUserMenu = () => {
  const [open, setOpen] = useState(true);

  return (
    <ThreadMenu
      setMenu={setOpen}
      items={[
        { label: "Copy link", shortcut: "⌘L" },
        { label: "Open split", icons: "/images/split.svg" },
      ]}
    />
  );
};