import type { Meta, StoryObj } from '@storybook/react';
import SettingItem from './settingItem';
import { SettingItemType } from '../../../../types/settingsTypes';

const meta: Meta<typeof SettingItem> = {
  title: 'Settings/SettingItem',
  component: SettingItem,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof SettingItem>;

/* ------------------ MOCK DATA ------------------ */

const checkboxItem: SettingItemType = {
  id: 'checkbox-1',
  title: 'Allow email domain join',
  desc: 'Users with approved domains can join automatically.',
  type: 'checkbox',
  options: [{ label: 'Enable domain join', value: true }],
};

const radioItem: SettingItemType = {
  id: 'radio-1',
  title: 'Workspace Language',
  desc: 'Choose default language.',
  type: 'radio',
  options: [
    { label: 'English (US)', value: 'en' },
    { label: 'Spanish', value: 'es' },
  ],
};

const inputItem: SettingItemType = {
  id: 'input-1',
  title: 'Workspace Name',
  desc: 'Update your workspace name.',
  type: 'input',
  placeholder: 'Enter workspace name...',
};

const selectItem: SettingItemType = {
  id: 'select-1',
  title: 'Timezone',
  desc: 'Select your workspace timezone.',
  type: 'select',
  options: [
    { value: 'UTC' },
    { value: 'EST' },
    { value: 'PST' },
  ],
};

/* ------------------ STORIES ------------------ */

export const Checkbox: Story = {
  args: {
    item: checkboxItem,
  },
};

export const Radio: Story = {
  args: {
    item: radioItem,
  },
};

export const Input: Story = {
  args: {
    item: inputItem,
  },
};

export const Select: Story = {
  args: {
    item: selectItem,
  },
};

/* Optional: show expanded by default (UX testing) */
export const ExpandedByDefault: Story = {
  args: {
    item: checkboxItem,
  },
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    button?.click();
  },
};