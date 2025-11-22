import '@/index.css'
import { MiscButton } from 'common'
import { expect } from '@storybook/jest'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { userEvent, within } from '@storybook/testing-library'
import axe from 'axe-core'
import React from 'react'
import iconContained from './assets/add-contained.svg'
import iconOutlined from './assets/add-outlined.svg'

const meta = {
  title: 'Components/Button',
  component: MiscButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    // backgroundColor: { control: 'color' },
  },
  args: { onClick: fn() },
} satisfies Meta<typeof MiscButton>

export default meta
type Story = StoryObj<typeof meta>

export const Clickable: Story = {
  args: {
    label: 'Clickable Button',
    testId: 'Clickable Button',
    ariaPressed: false,
    onClick: fn(),
  },
}
export const Contained: Story = {
  args: {
    label: 'Button',
    variant: 'contained',
    ariaLabel: 'Contained Button',
    testId: 'Contained Button',
    ariaPressed: false,
    className: '',
  },
}

Contained.play = async ({ canvasElement }) => {
  const canvas = within(canvasElement)
  const button = canvas.getByText('Button')
  await userEvent.click(button)
}

export const Outlined: Story = {
  args: {
    label: 'Button',
    variant: 'outlined',
    testId: 'Outlined Button',
  },
}

export const label: Story = {
  args: {
    label: 'Button',
    variant: 'text',
    testId: 'Text Button',
  },
}
export const ContainedSuccess: Story = {
  args: {
    label: 'Button',
    variant: 'contained',
    className: '',
    color: 'success',
    testId: 'Contained Success Button',
  },
}

export const OutlinedSuccess: Story = {
  args: {
    label: 'Button',
    variant: 'outlined',
    color: 'success',
    testId: 'Outlined Success Button',
  },
}

export const TextSuccess: Story = {
  args: {
    label: 'Button',
    variant: 'text',
    color: 'success',
    testId: 'Text Success Button',
  },
}
export const ContainedWarning: Story = {
  args: {
    label: 'Button',
    variant: 'contained',
    className: '',
    color: 'warning',
    testId: 'Contained Warning Button',
  },
}

export const OutlinedWarning: Story = {
  args: {
    label: 'Button',
    variant: 'outlined',
    color: 'warning',
    testId: 'Outlined Warning Button',
  },
}

export const TextWarning: Story = {
  args: {
    label: 'Button',
    variant: 'text',
    color: 'warning',
    testId: 'Text Warning Button',
  },
}
export const ContainedError: Story = {
  args: {
    label: 'Button',
    variant: 'contained',
    className: '',
    color: 'error',
    testId: 'Contained Error Button',
  },
}

export const OutlinedError: Story = {
  args: {
    label: 'Button',
    variant: 'outlined',
    color: 'error',
    testId: 'Outlined Error Button',
  },
}

export const TextError: Story = {
  args: {
    label: 'Button',
    variant: 'text',
    color: 'error',
    testId: 'Text Error Button',
  },
}
export const ContainedInfo: Story = {
  args: {
    label: 'Button',
    variant: 'contained',
    className: '',
    color: 'info',
    testId: 'Contained Info Button',
  },
}

export const OutlinedInfo: Story = {
  args: {
    label: 'Button',
    variant: 'outlined',
    color: 'info',
    testId: 'Outlined Info Button',
  },
}

export const TextInfo: Story = {
  args: {
    label: 'Button',
    variant: 'text',
    color: 'info',
    testId: 'Text Info Button',
  },
}

export const ContainedDisable: Story = {
  args: {
    label: 'Disable Button',
    variant: 'contained',
    disabled: true,
    testId: 'Contained Disable Button',
  },
}

export const OutlinedDisable: Story = {
  args: {
    label: 'Disable Button',
    variant: 'outlined',
    disabled: true,
    testId: 'Outlined Disable Button',
  },
}

export const FullWidth: Story = {
  args: {
    label: 'Disable Button',
    variant: 'text',
    fullWidth: true,
    testId: 'Text Disable Button',
  },
}

export const TextDisable: Story = {
  args: {
    label: 'Disable Button',
    variant: 'text',
    disabled: true,
    testId: 'Text Disable Button',
  },
}

export const WithIconContained: Story = {
  args: {
    label: 'Button',
    startIcon: React.createElement('img', {
      width: '24px',
      height: '24px',
      src: iconContained,
      alt: 'icon',
    }),
    variant: 'contained',
    testId: 'Contained With Icon Button',
  },
}
export const WithIconOutlined: Story = {
  args: {
    label: 'Button',
    startIcon: React.createElement('img', {
      width: '24px',
      height: '24px',
      src: iconOutlined,
      alt: 'icon',
    }),
    variant: 'outlined',
    testId: 'Outlined With Icon Button',
  },
}
export const WithIconlabel: Story = {
  args: {
    label: 'Button',
    endIcon: React.createElement('img', {
      width: '24px',
      height: '24px',
      src: iconOutlined,
      alt: 'icon',
    }),
    variant: 'text',
    testId: 'Text With Icon Button',
  },
}
export const IconButtonContained: Story = {
  args: {
    startIcon: React.createElement('img', {
      width: '24px',
      height: '24px',
      src: iconContained,
      alt: 'icon',
    }),
    variant: 'contained',
    testId: 'Contained Icon Button',
  },
}
export const IconButtonOutlined: Story = {
  args: {
    endIcon: React.createElement('img', {
      width: '24px',
      height: '24px',
      src: iconOutlined,
      alt: 'icon',
    }),
    variant: 'outlined',
    testId: 'Outlined Icon Button',
  },
}
export const IconButtonlabel: Story = {
  args: {
    endIcon: React.createElement('img', {
      width: '24px',
      height: '24px',
      src: iconOutlined,
      alt: 'icon',
    }),
    variant: 'text',
    testId: 'Text Icon Button',
  },
}

ContainedDisable.play = async ({ canvasElement }) => {
  const canvas = within(canvasElement)
  const button = canvas.getByTestId('Contained Disable Button')
  expect(button).toBeDisabled()
}

Contained.play = async ({ canvasElement }) => {
  const canvas = within(canvasElement)
  const button = canvas.getByTestId('Contained Button')

  expect(button).toHaveAttribute('aria-label', 'Contained Button')

  expect(button).toHaveAttribute('aria-pressed', 'false')

  const results = await axe.run(button)
  expect(results.violations).toHaveLength(0)
}

Clickable.play = async ({ canvasElement }) => {
  const canvas = within(canvasElement)
  const button = canvas.getByTestId('Clickable Button')

  await userEvent.click(button)

  expect(Clickable.args?.onClick).toHaveBeenCalledTimes(1)
}

Contained.play = async ({ canvasElement }) => {
  const canvas = within(canvasElement)
  const button = canvas.getByTestId('Primary Contained Button')

  expect(button).toHaveClass('bg-primary-40')
}

IconButtonlabel.play = async ({ canvasElement }) => {
  const canvas = within(canvasElement)
  const button = canvas.getByTestId('With Icon Button')

  expect(button.querySelector('svg')).toBeInTheDocument()
}

FullWidth.play = async ({ canvasElement }) => {
  const canvas = within(canvasElement)
  const button = canvas.getByTestId('Full Width Button')

  expect(button).toHaveClass('w-full')
}
