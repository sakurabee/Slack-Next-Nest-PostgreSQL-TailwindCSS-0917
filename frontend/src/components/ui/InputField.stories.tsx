import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import InputField from './InputField';

const meta: Meta<typeof InputField> = {
  title: 'components/ui/more/InputField',
  component: InputField,

  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password'],
    },
    placeholder: {
      control: 'text',
    },
    autoFocus: {
      control: 'boolean',
    },
    className: {
      control: 'text', // 🔥 Tailwind live editing
    },
  },
};

export default meta;

type Story = StoryObj<typeof InputField>;


// 🔥 Playground (MAIN STORY)
export const Playground: Story = {
  args: {
    type: 'text',
    placeholder: "ere...",
    className: "bg-red",
    value: "asdfsfd",
    autoFocus: true
  },

  render: (args) => {
    const [value, setValue] = useState('');

    return (
      <div className="p-10 bg-gray-50 min-h-screen">
        <InputField
          {...args}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    );
  },
};


// 🔹 Default
export const Default: Story = {
  render: () => {
    const [value, setValue] = useState('');

    return (
      <InputField
        placeholder="Default input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    );
  },
};


// 🔹 Email
export const Email: Story = {
  render: () => {
    const [value, setValue] = useState('');

    return (
      <InputField
        type="email"
        placeholder="name@work-email.com"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    );
  },
};


// 🔹 Password
export const Password: Story = {
  render: () => {
    const [value, setValue] = useState('');

    return (
      <InputField
        type="password"
        placeholder="Enter password"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    );
  },
};


// 🔹 Autofocus
export const AutoFocus: Story = {
  render: () => {
    const [value, setValue] = useState('');

    return (
      <InputField
        autoFocus
        placeholder="Auto focus input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    );
  },
};


// 🔹 Custom Tailwind Style
export const CustomStyled: Story = {
  args: {
    className: "",
    type: "password",
    placeholder: "ppppppppppp"
  },

  render: () => {
    const [value, setValue] = useState('');

    return (
      <InputField
        placeholder="Styled input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="bg-white shadow-lg border-blue-400"
      />
    );
  }
};