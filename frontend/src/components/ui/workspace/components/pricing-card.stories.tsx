import type { Meta, StoryObj } from "@storybook/react";
import PricingCard from "./pricing-card";

const meta: Meta<typeof PricingCard> = {
    title: "components/ui/workspace/PricingCard",
    component: PricingCard,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="p-8 bg-[#1a1d21] flex justify-center">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof PricingCard>;

export const Default: Story = {};
