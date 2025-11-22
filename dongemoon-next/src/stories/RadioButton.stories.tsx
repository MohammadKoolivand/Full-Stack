import { MiscRadioButton } from 'common'
import { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

const meta: Meta<typeof MiscRadioButton> = {
  title: 'Components/RadioButton',
  component: MiscRadioButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}
export default meta

type Story = StoryObj<typeof MiscRadioButton>

// ✅ Basic Story
const BasicComponent = () => {
  const [selected, setSelected] = useState('option1')

  return (
    <div className='flex flex-col gap-4'>
      <MiscRadioButton
        name='basic'
        value='option1'
        label='گزینه اول'
        color='primary'
        checked={selected === 'option1'}
        onChange={() => setSelected('option1')}
      />
      <MiscRadioButton
        name='basic'
        value='option2'
        label='گزینه دوم'
        color='primary'
        checked={selected === 'option2'}
        onChange={() => setSelected('option2')}
      />
    </div>
  )
}
export const Basic: Story = {
  render: () => <BasicComponent />,
}

// ✅ AllColors Story
const AllColorsComponent = () => {
  const colors = ['primary', 'success', 'error', 'warning', 'info'] as const
  const [selected, setSelected] = useState('secondary')

  return (
    <div className='flex flex-col gap-3'>
      {colors.map((color) => (
        <MiscRadioButton
          key={color}
          name='colors'
          value={color}
          label={`Color: ${color}`}
          color={color}
          checked={selected === color}
          onChange={() => setSelected(color)}
        />
      ))}
    </div>
  )
}
export const AllColors: Story = {
  render: () => <AllColorsComponent />,
}

// ✅ Disabled Story (بدون تغییر چون useState نداره)
export const Disabled: Story = {
  render: () => (
    <div className='flex flex-col gap-4'>
      <MiscRadioButton
        name='disabled'
        value='1'
        label='Disabled Checked'
        color='error'
        checked
        disabled
      />
      <MiscRadioButton
        name='disabled'
        value='2'
        label='Disabled Unchecked'
        color='success'
        disabled
      />
    </div>
  ),
}

// ✅ DefaultChecked Story (بدون تغییر)
export const DefaultChecked: Story = {
  render: () => (
    <div className='flex flex-col gap-4'>
      <MiscRadioButton
        name='default'
        value='1'
        label='Default Checked'
        color='warning'
        defaultChecked
      />
      <MiscRadioButton name='default' value='2' label='Not Checked' color='info' />
    </div>
  ),
}
