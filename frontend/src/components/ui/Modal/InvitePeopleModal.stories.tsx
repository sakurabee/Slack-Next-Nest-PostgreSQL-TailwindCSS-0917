// DKH

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import React, { useState } from "react";
import InvitePeopelModal from "./InvitePeopleModal";

const meta = {
  title: "components/ui/modal/InvitePeopelModal",
  component: InvitePeopelModal,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    modal: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof InvitePeopelModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {
  args: {
    modal: false,
    onClose: () => {},
  },

  render: (args) => {
    return (
      <div className="p-10">
        {{...args}.modal && <InvitePeopelModal {...args} onClose={() => {}} />}
        <p className="mt-4 text-gray-500">Modal is closed</p>
      </div>
    );
  },
};

export const Open: Story = {
  args: {
    modal: true,
    onClose: () => {},
  },
  render: (args) => {
    return (
      <div className="p-10">
        {{...args}.modal && <InvitePeopelModal {...args} onClose={() => {}} />}
        <p className="mt-4 text-gray-500">Modal is open</p>
      </div>
    );
  },
};
