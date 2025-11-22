'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MiscTypography } from '@/common'
import { FooterColumns } from '@/constants'
import { IconsSet, VectorSet } from '@/assets'

export default function Footer() {
  return (
    <footer className='w-full max-w-7xl mx-auto pb-6 mt-36 px-6'>
      <div className='flex flex-col md:flex-row mb-12 justify-between gap-8 md:gap-0'>
        <div className='flex flex-col gap-2'>
          <div className='flex items-center gap-2'>
            <Image src={VectorSet.logo} alt='logo' width={36} height={36} />
            <MiscTypography className='text-2xl font-bold text-primary-40'>گشتمون</MiscTypography>
          </div>
          <MiscTypography className='text-sm font-normal text-[#171A1FFF]'>
            همراهی مطمئن برای کشف بهترین جاذبه‌های کشور
          </MiscTypography>
          <div className='flex gap-2 mt-2'>
            <Link href='#'>
              <Image src={IconsSet.whatsapp} alt='whatsapp' width={24} height={24} />
            </Link>
            <Link href='#'>
              <Image src={IconsSet.instagram} alt='instagram' width={24} height={24} />
            </Link>
            <Link href='#'>
              <Image src={IconsSet.telegram} alt='telegram' width={24} height={24} />
            </Link>
            <Link href='#'>
              <Image src={IconsSet.youtube} alt='youtube' width={24} height={24} />
            </Link>
          </div>
        </div>

        <div className='hidden md:flex gap-12'>
          {FooterColumns.map((col) => (
            <div key={col.title} className='flex flex-col'>
              <MiscTypography className='text-lg font-semibold text-[#171A1FFF]'>
                {col.title}
              </MiscTypography>
              <ul className='mt-2 flex flex-col gap-1'>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className='text-sm font-normal text-[#171A1FFF] hover:text-blue-600 transition-colors'
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <hr className='border-gray-200' />
      <MiscTypography className='text-sm font-normal text-[#171A1FCC] mt-6 block text-center'>
        © {new Date().getFullYear()} گشتمون. کلیه حقوق محفوظ است. (نسخه 3.0.0)
      </MiscTypography>
    </footer>
  )
}
