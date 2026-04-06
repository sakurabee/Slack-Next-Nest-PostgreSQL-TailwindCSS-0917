import type { Meta, StoryObj } from "@storybook/react";
import PricingPage from "./pricing-page";

const meta: Meta<typeof PricingPage> = {
    title: "components/ui/workspace/PricingPage",
    component: PricingPage,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof PricingPage>;

export const Default: Story = {};
