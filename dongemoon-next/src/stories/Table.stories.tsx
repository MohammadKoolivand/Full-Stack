import '@/index.css'
import { TableBody, TableCell, TableHead, TableHeaderCell, TableRoot, TableRow } from 'common'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Table',
  component: TableRoot,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof TableRoot>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <TableRoot className='border border-neutral-20'>
      <TableHead>
        <TableRow>
          <TableHeaderCell>ID</TableHeaderCell>
          <TableHeaderCell>Name</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>1</TableCell>
          <TableCell>John Doe</TableCell>
          <TableCell>Active</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>2</TableCell>
          <TableCell>Jane Smith</TableCell>
          <TableCell>Inactive</TableCell>
        </TableRow>
      </TableBody>
    </TableRoot>
  ),
}

export const CustomStyled: Story = {
  render: () => (
    <TableRoot className='border-2 border-info-50 rounded-lg shadow-lg'>
      <TableHead>
        <TableRow className='bg-blue-100'>
          <TableHeaderCell className='text-info-70 font-extrabold text-lg'>Product</TableHeaderCell>
          <TableHeaderCell className='text-info-70 font-extrabold text-lg'>Price</TableHeaderCell>
          <TableHeaderCell className='text-info-70 font-extrabold text-lg'>Stock</TableHeaderCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow className='hover:bg-info-100 cursor-pointer transition-colors'>
          <TableCell className='text-neutral-80'>Laptop</TableCell>
          <TableCell className='text-success-40 font-semibold'>$1200</TableCell>
          <TableCell className='text-neutral-50'>Available</TableCell>
        </TableRow>
        <TableRow className='hover:bg-info-100 cursor-pointer transition-colors'>
          <TableCell className='text-neutral-80'>Phone</TableCell>
          <TableCell className='text-success-40 font-semibold'>$800</TableCell>
          <TableCell className='text-neutral-50'>Limited</TableCell>
        </TableRow>
      </TableBody>
    </TableRoot>
  ),
}

export const WithActions: Story = {
  render: () => (
    <TableRoot className='border border-neutral-30 rounded-md'>
      <TableHead>
        <TableRow>
          <TableHeaderCell>User</TableHeaderCell>
          <TableHeaderCell>Email</TableHeaderCell>
          <TableHeaderCell>Actions</TableHeaderCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>John Doe</TableCell>
          <TableCell>john@example.com</TableCell>
          <TableCell>
            <button className='bg-info-50 text-[#fff] px-3 py-1 rounded mr-2 hover:opacity-90'>
              Edit
            </button>
            <button className='bg-error-50 text-[#fff] px-3 py-1 rounded hover:opacity-90'>
              Delete
            </button>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Jane Smith</TableCell>
          <TableCell>jane@example.com</TableCell>
          <TableCell>
            <button className='bg-info-50 text-[#fff] px-3 py-1 rounded mr-2 hover:opacity-90'>
              Edit
            </button>
            <button className='bg-error-50 text-[#fff] px-3 py-1 rounded hover:opacity-90'>
              Delete
            </button>
          </TableCell>
        </TableRow>
      </TableBody>
    </TableRoot>
  ),
}

export const Scrollable: Story = {
  render: () => (
    <div style={{ maxHeight: '200px', overflowY: 'auto', border: '1px solid #ccc' }}>
      <TableRoot className='min-w-full'>
        <TableHead>
          <TableRow className='bg-neutral-99'>
            <TableHeaderCell>ID</TableHeaderCell>
            <TableHeaderCell>Name</TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {Array.from({ length: 15 }).map((_, i) => (
            <TableRow key={i} className='hover:bg-primary-100  cursor-pointer'>
              <TableCell>{i + 1}</TableCell>
              <TableCell>User {i + 1}</TableCell>
              <TableCell>{i % 2 === 0 ? 'Active' : 'Inactive'}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableRoot>
    </div>
  ),
}
