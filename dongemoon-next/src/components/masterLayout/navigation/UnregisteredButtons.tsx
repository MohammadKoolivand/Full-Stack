'use client'

import { MiscButton } from '@/common'
import { useRouter } from 'next/navigation'

export default function UnregisteredButtons() {
  const router = useRouter()

  return (
    <div className='flex justify-between gap-2'>
      <MiscButton
        label='ثبت نام'
        variant='text'
        onClick={() => router.push('/register')}
        color='primary'
      />
      <MiscButton label='ورود' variant='contained' onClick={() => router.push('/login')} />
    </div>
  )
}
