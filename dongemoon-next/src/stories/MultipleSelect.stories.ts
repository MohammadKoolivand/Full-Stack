import '@/index.css'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { MultipleSelect } from 'common'

const meta: Meta<typeof MultipleSelect> = {
  title: 'Components/MultipleSelect',
  component: MultipleSelect,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onChange: fn() },
}

export default meta
type Story = StoryObj<typeof meta>

export const BasicMultipleSelect: Story = {
  args: {
    valueKey: 'id',
    labelKey: 'title',
    label: 'Select Items',
    placeholder: 'Choose options',
    options: [
      { id: 1, title: 'First Item' },
      { id: 2, title: 'Second Item' },
      { id: 3, title: 'Third Item' },
      { id: 4, title: 'Fourth Item' },
      { id: 5, title: 'Fifth Item' },
    ],
  },
}

export const WithDefaultValues: Story = {
  args: {
    valueKey: 'id',
    labelKey: 'title',
    label: 'Select Items',
    placeholder: 'Choose options',
    defaultValue: [2, 4],
    options: [
      { id: 1, title: 'First Item' },
      { id: 2, title: 'Second Item' },
      { id: 3, title: 'Third Item' },
      { id: 4, title: 'Fourth Item' },
      { id: 5, title: 'Fifth Item' },
    ],
  },
}

export const WithErrorMessage: Story = {
  args: {
    valueKey: 'id',
    labelKey: 'title',
    label: 'Select Items',
    placeholder: 'Choose options',
    defaultValue: [3],
    errorMessage: 'You must select at least two items',
    options: [
      { id: 1, title: 'First Item' },
      { id: 2, title: 'Second Item' },
      { id: 3, title: 'Third Item' },
      { id: 4, title: 'Fourth Item' },
      { id: 5, title: 'Fifth Item' },
    ],
  },
}

export const DisabledState: Story = {
  args: {
    valueKey: 'id',
    labelKey: 'title',
    label: 'Disabled Select',
    placeholder: 'Choose options',
    disabled: true,
    defaultValue: [1, 5],
    options: [
      { id: 1, title: 'First Item' },
      { id: 2, title: 'Second Item' },
      { id: 3, title: 'Third Item' },
      { id: 4, title: 'Fourth Item' },
      { id: 5, title: 'Fifth Item' },
    ],
  },
}

export const WithCustomLabels: Story = {
  args: {
    valueKey: 'id',
    labelKey: ['firstName', 'lastName'],
    label: 'Select Users',
    placeholder: 'Choose users',
    options: [
      { id: 1, firstName: 'John', lastName: 'Doe' },
      { id: 2, firstName: 'Jane', lastName: 'Smith' },
      { id: 3, firstName: 'Alice', lastName: 'Johnson' },
    ],
  },
}
