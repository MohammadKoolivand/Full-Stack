import { MiscButton, MiscSnackbar } from 'common'
import { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

const meta: Meta<typeof MiscSnackbar> = {
  title: 'Components/Snackbar',
  component: MiscSnackbar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}
export default meta

type Story = StoryObj<typeof MiscSnackbar>

const SnackbarExample = ({
  type,
  text,
  color,
}: {
  type: 'primary' | 'success' | 'error' | 'warning' | 'info'
  text: string
  color: 'primary' | 'success' | 'error' | 'warning' | 'info'
}) => {
  const [showSnackbar, setShowSnackbar] = useState(false)
  return (
    <>
      <MiscButton
        label={`Show ${type}`}
        variant='outlined'
        color={color}
        onClick={() => setShowSnackbar(true)}
      />
      {showSnackbar && (
        <MiscSnackbar
          className='fixed left-4 bottom-4'
          type={type}
          duration={4000}
          onClose={() => setShowSnackbar(false)}
        >
          {text}
        </MiscSnackbar>
      )}
    </>
  )
}

export const PrimarySnackbar: Story = {
  render: () => (
    <SnackbarExample type='primary' color='primary' text='Primary! Your action was completed.' />
  ),
}

export const SuccessSnackbar: Story = {
  render: () => (
    <SnackbarExample type='success' color='success' text='Success! Your action was completed.' />
  ),
}

export const ErrorSnackbar: Story = {
  render: () => (
    <SnackbarExample
      type='error'
      color='error'
      text={'Error! Something went wrong. Please try again'}
    />
  ),
}

export const WarningSnackbar: Story = {
  render: () => (
    <SnackbarExample
      type='warning'
      color='warning'
      text='Warning! Please double-check your inputs.'
    />
  ),
}

export const InfoSnackbar: Story = {
  render: () => (
    <SnackbarExample type='info' color='info' text='Info: This is an informational message.' />
  ),
}

// Location variations
const LocationSnackbarExample = () => {
  const [show1, setShow1] = useState(false)
  const [show2, setShow2] = useState(false)
  const [show3, setShow3] = useState(false)
  const [show4, setShow4] = useState(false)

  return (
    <>
      <MiscButton
        className='my-5'
        variant='outlined'
        label='Bottom Left'
        onClick={() => setShow1(true)}
      />
      <MiscButton
        className='my-5'
        variant='outlined'
        label='Bottom Right'
        onClick={() => setShow2(true)}
      />
      <MiscButton
        className='my-5'
        variant='outlined'
        label='Top Left'
        onClick={() => setShow3(true)}
      />
      <MiscButton
        className='my-5'
        variant='outlined'
        label='Top Right'
        onClick={() => setShow4(true)}
      />

      {show1 && (
        <MiscSnackbar
          className='fixed left-4 bottom-4'
          type='info'
          duration={4000}
          onClose={() => setShow1(false)}
        >
          This is a info message.
        </MiscSnackbar>
      )}
      {show2 && (
        <MiscSnackbar
          className='fixed right-4 bottom-4'
          type='info'
          duration={4000}
          onClose={() => setShow2(false)}
        >
          This is a info message.
        </MiscSnackbar>
      )}
      {show3 && (
        <MiscSnackbar
          className='fixed left-4 top-4'
          type='info'
          duration={4000}
          onClose={() => setShow3(false)}
        >
          This is a info message.
        </MiscSnackbar>
      )}
      {show4 && (
        <MiscSnackbar
          className='fixed right-4 top-4'
          type='info'
          duration={4000}
          onClose={() => setShow4(false)}
        >
          This is a info message.
        </MiscSnackbar>
      )}
    </>
  )
}

export const LocationSnackbar: Story = {
  render: () => <LocationSnackbarExample />,
}
