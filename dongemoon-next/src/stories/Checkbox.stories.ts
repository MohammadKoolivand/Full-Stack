import '@/index.css'
import { MiscCheckBox } from 'common'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/CheckBox',
  component: MiscCheckBox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof MiscCheckBox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 'default',
    onChange: () => {},
  },
}

export const DefaultIndeterminate: Story = {
  args: {
    id: 'default',
    indeterminate: true,
    onChange: () => {},
  },
}

export const Primary: Story = {
  args: {
    id: 'primary',
    color: 'primary',
    onChange: () => {},
  },
}

export const Success: Story = {
  args: {
    id: 'success',
    color: 'success',
    onChange: () => {},
  },
}

export const Error: Story = {
  args: {
    id: 'error',
    color: 'error',
    onChange: () => {},
  },
}

export const Warning: Story = {
  args: {
    id: 'warning',
    color: 'warning',
    onChange: () => {},
  },
}

export const Info: Story = {
  args: {
    id: 'info',
    color: 'info',
    onChange: () => {},
  },
}

export const DisabledInfo: Story = {
  args: {
    id: 'info',
    disabled: true,
    color: 'info',
    onChange: () => {},
  },
}
export const DefaultLabel: Story = {
  args: {
    id: 'default',
    label: 'Default Checkbox',
    onChange: () => {},
  },
}

export const PrimaryLabel: Story = {
  args: {
    id: 'primary',
    label: 'Primary Checkbox',
    color: 'primary',
    onChange: () => {},
  },
}

export const SuccessLabel: Story = {
  args: {
    id: 'success',
    label: 'Success Checkbox',
    color: 'success',
    onChange: () => {},
  },
}

export const ErrorLabel: Story = {
  args: {
    id: 'error',
    label: 'Error Checkbox',
    color: 'error',
    onChange: () => {},
  },
}

export const WarningLabel: Story = {
  args: {
    id: 'warning',
    label: 'Warning Checkbox',
    color: 'warning',
    onChange: () => {},
  },
}

export const InfoLabel: Story = {
  args: {
    id: 'info',
    label: 'Info Checkbox',
    color: 'info',
    onChange: () => {},
  },
}
