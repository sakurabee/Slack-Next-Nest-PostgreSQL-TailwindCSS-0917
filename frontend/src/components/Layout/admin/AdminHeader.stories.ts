import type { Meta, StoryObj } from '@storybook/react';
import { AdminHeader } from './AdminHeader';

const meta: Meta<typeof AdminHeader> = {
  title: 'Components/ui/Admin/Element/AdminHeader',
  component: AdminHeader,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    linkText: { control: 'text' },
    buttonLabel: { control: 'text' },
    buttonShow: { control: 'boolean' },
    onButtonClick: { action: 'button clicked' },
    onLinkClick: { action: 'link clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof AdminHeader>;

export const Default: Story = {
  args: {
    title: 'Invite people',
    description: 'Add teammates to your workspace.',
    linkText: 'Learn more',
    buttonLabel: 'Invite People',
  },
};

export const NoButton: Story = {
  args: {
    title: 'Analytics',
    description: 'View stats for your workspace.',
    buttonShow: false,
  },
};

export const NoLink: Story = {
  args: {
    title: 'Manage members',
    description: 'Add teammates to your workspace.',
    buttonLabel: 'Invite People',
  },
};

export const LongText: Story = {
  args: {
    title: 'Invite your team to collaborate',
    description:
      'Invite others to join your workspace. You can also allow members to sign up using your company email domain.',
    linkText: 'Set up your email domain',
    buttonLabel: 'Invite People',
  },
};
