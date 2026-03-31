import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import WeeklyCheckInCard from "./WeeklyCheckInCard";
import { FaBullhorn } from "react-icons/fa";

const meta: Meta< typeof WeeklyCheckInCard> = {
  title: "Components/WeeklyCheckInCard",
  component: WeeklyCheckInCard,
  tags: ["autodocs"], // optional, Storybook docs
};

export default meta;

type Story = StoryObj< typeof WeeklyCheckInCard>;

export const Default: Story = {
  args: {
    bgcolor:"red",
    title: "Weekly check in",
    description: "Automatically send a weekly message asking for updates from the team",
    icon: FaBullhorn,
  },
};