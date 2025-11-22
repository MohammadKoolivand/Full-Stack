import '@/index.css'
import { MiscInput } from 'common'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'

const meta: Meta<typeof MiscInput> = {
  title: 'Components/Input',
  component: MiscInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    // backgroundColor: { control: 'color' },
  },
  args: { onChange: fn() },
}

export default meta
type Story = StoryObj<typeof meta>

export const BasicInput: Story = {
  args: {
    label: 'عنوان',
    testId: 'basic-input',
  },
}

export const DefaultValueInput: Story = {
  args: {
    label: 'عنوان',
    value: 'Default value',
    testId: 'default-value-input',
  },
}

export const ErrorInput: Story = {
  args: {
    label: 'عنوان',
    value: 'Invalid value',
    errorMessage: 'This field is required',
    testId: 'error-input',
  },
}

export const DisabledInput: Story = {
  args: {
    label: 'عنوان',
    value: 'Disabled value',
    disabled: true,
    testId: 'disabled-input',
  },
}

export const PlaceholderInput: Story = {
  args: {
    label: 'عنوان',
    placeholder: 'Type something...',
    testId: 'placeholder-input',
  },
}
