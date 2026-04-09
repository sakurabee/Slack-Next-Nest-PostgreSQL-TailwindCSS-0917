import type { Meta, StoryObj } from '@storybook/react';
import { InfoBanner } from './InfoBanner';

const meta: Meta<typeof InfoBanner> = {
  title: 'Settings/InfoBanner',
  component: InfoBanner,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
    },
    linkText: {
      control: 'text',
    },
    linkHref: {
      control: 'text',
    },
  },
};

export default meta;

type Story = StoryObj<typeof InfoBanner>;

export const Default: Story = {
  args: {
    id: '1',
    text: 'Authentication configuration has moved to a',
    linkText: 'new page',
    linkHref: '/settings/authentication',
  },
};

export const SecurityNotice: Story = {
  args: {
    id: '2',
    text: 'Security settings have moved to a',
    linkText: 'new page',
    linkHref: '/settings/security',
  },
};

export const LongText: Story = {
  args: {
    id: '3',
    text: 'This is a longer informational message explaining that some configuration has been relocated to improve system organization and user experience.',
    linkText: 'Learn more',
    linkHref: '#',
  },
};