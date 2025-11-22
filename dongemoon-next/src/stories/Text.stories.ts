import '@/index.css'
import { MiscTypography } from 'common'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Text',
  component: MiscTypography,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof MiscTypography>

export default meta
type Story = StoryObj<typeof meta>

export const Heading: Story = {
  args: {
    variant: 'h1',
    children: 'Heading 1',
  },
}
export const HeadingPrimary: Story = {
  args: {
    variant: 'h1',
    color: 'primary',
    children: 'Heading 1',
  },
}
export const HeadingSuccess: Story = {
  args: {
    variant: 'h1',
    color: 'success',
    children: 'Heading 1',
  },
}
export const HeadingWarning: Story = {
  args: {
    variant: 'h1',
    color: 'warning',
    children: 'Heading 1',
  },
}
export const HeadingError: Story = {
  args: {
    variant: 'h1',
    color: 'error',
    children: 'Heading 1',
  },
}
export const HeadingInfo: Story = {
  args: {
    variant: 'h1',
    color: 'info',
    children: 'Heading 1',
  },
}

export const Title1Text: Story = {
  args: {
    variant: 'title1',
    children: 'Title 1',
  },
}

export const Title2Text: Story = {
  args: {
    variant: 'title2',
    children: 'Title 2',
  },
}

export const BodyText: Story = {
  args: {
    variant: 'body',
    children: 'Body',
  },
}

export const SubtitleText: Story = {
  args: {
    variant: 'subtitle',
    children: 'Subtitle',
  },
}
