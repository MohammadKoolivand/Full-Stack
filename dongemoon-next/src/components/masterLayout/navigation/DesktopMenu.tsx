'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'
import { Menus } from '@/constants/menus'
import { MiscTypography } from '@/common'
import { VectorSet } from '@/assets'
import { useAppSelector } from '@/redux/store'
import { userInfo } from '@/redux/slices/userSlice'
import UnregisteredButtons from './UnregisteredButtons'
import ProfilePanel from './ProfilePanel'

export interface MenuItem {
  title: string
  path: string
  id: number
  icon: string
}
export default function DesktopMenu() {
  const pathname = usePathname()
  const { token } = useAppSelector(userInfo)

  return (
    <div className='fixed top-0 w-full bg-neutral-100 z-[500] hidden md:flex flex-row-reverse px-5 justify-between items-center h-[55px] max-w-[100vw] shadow-card'>
      <Image
        src={VectorSet.logo}
        alt='logo'
        width={40}
        height={40}
        className='h-[40px] w-[40px]'
        priority
      />

      <div className='flex items-start gap-1'>
        {Menus.map((item) => (
          <Link
            key={item.id}
            href={item.path}
            className={clsx(
              'h-[40px] flex items-center px-2 justify-center rounded-lg transition-all',
              pathname === item.path ? 'bg-info-100' : 'hover:bg-primary-99',
            )}
          >
            <MiscTypography variant={pathname === item.path ? 'title1' : 'title2'}>
              {item.title}
            </MiscTypography>
          </Link>
        ))}
      </div>

      <div className='flex h-[40px] items-center'>
        {token && token.length > 0 ? <ProfilePanel /> : <UnregisteredButtons />}
      </div>
    </div>
  )
}
