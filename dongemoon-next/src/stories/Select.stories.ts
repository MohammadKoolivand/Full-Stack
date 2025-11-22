import '@/index.css'
import { MiscSelect } from 'common'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'

const meta: Meta<typeof MiscSelect> = {
  title: 'Components/Select',
  component: MiscSelect,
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

export const BasicSelect: Story = {
  args: {
    valueKey: 'id',
    labelKey: 'title',
    label: 'Select',
    testId: 'basic-input',
    options: [
      { id: 2, title: 'First Item' },
      { id: 1, title: 'Second Item' },
      { id: 3, title: 'Third Item' },
      { id: 5, title: 'Fourth Item' },
      { id: 4, title: 'Fifth Item' },
    ],
  },
}

export const DefaultValue: Story = {
  args: {
    valueKey: 'id',
    labelKey: 'title',
    label: 'Select',
    testId: 'basic-input',
    defaultValue: 3,
    options: [
      { id: 2, title: 'First Item' },
      { id: 1, title: 'Second Item' },
      { id: 3, title: 'Third Item' },
      { id: 5, title: 'Fourth Item' },
      { id: 4, title: 'Fifth Item' },
    ],
  },
}

export const ErrorMessage: Story = {
  args: {
    valueKey: 'id',
    labelKey: 'title',
    label: 'Select',
    testId: 'basic-input',
    defaultValue: 4,
    errorMessage: 'This is an error message',
    options: [
      { id: 2, title: 'First Item' },
      { id: 1, title: 'Second Item' },
      { id: 3, title: 'Third Item' },
      { id: 5, title: 'Fourth Item' },
      { id: 4, title: 'Fifth Item' },
    ],
  },
}

export const Disabled: Story = {
  args: {
    valueKey: 'id',
    labelKey: 'title',
    label: 'Select',
    testId: 'basic-input',
    disabled: true,
    defaultValue: 2,
    errorMessage: 'This is an error message',
    options: [
      { id: 2, title: 'First Item' },
      { id: 1, title: 'Second Item' },
      { id: 3, title: 'Third Item' },
      { id: 5, title: 'Fourth Item' },
      { id: 4, title: 'Fifth Item' },
    ],
  },
}
