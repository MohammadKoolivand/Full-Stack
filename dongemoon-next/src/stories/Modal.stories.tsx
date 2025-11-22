import { MiscButton, MiscInput, MiscModal, MiscTypography } from 'common'
import { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

const meta: Meta<typeof MiscModal> = {
  title: 'Components/Modal',
  component: MiscModal,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}
export default meta

type Story = StoryObj<typeof MiscModal>

const WithSubmitAndCancelComponent = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <MiscButton label='Open Modal' onClick={() => setIsOpen(true)} />
      <MiscModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={() => {
          alert('Submitted!')
          setIsOpen(false)
        }}
        title='Confirm Modal'
      >
        <MiscTypography variant='body'>Are you sure you want to continue?</MiscTypography>
      </MiscModal>
    </>
  )
}

export const WithSubmitAndCancel: Story = {
  render: () => <WithSubmitAndCancelComponent />,
}

const OnlyCloseComponent = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <MiscButton label='Open Info Modal' onClick={() => setIsOpen(true)} />
      <MiscModal isOpen={isOpen} onClose={() => setIsOpen(false)} title='Notice'>
        <MiscTypography variant='body'>
          The service is being updated. Please try again in a few minutes.
        </MiscTypography>
      </MiscModal>
    </>
  )
}

export const OnlyClose: Story = {
  render: () => <OnlyCloseComponent />,
}

const WithFormContentComponent = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({ email: '', message: '' })

  return (
    <>
      <MiscButton label='Open Form Modal' onClick={() => setIsOpen(true)} />
      <MiscModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={() => {
          alert(`Sent:\nEmail: ${formData.email}\nMessage: ${formData.message}`)
          setIsOpen(false)
        }}
        closable
        title='Send Message'
      >
        <div className='flex flex-col gap-4'>
          <MiscInput
            label='Email'
            className='border rounded'
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <MiscInput
            label='Message'
            className='border rounded'
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          />
        </div>
      </MiscModal>
    </>
  )
}

export const WithFormContent: Story = {
  render: () => <WithFormContentComponent />,
}
