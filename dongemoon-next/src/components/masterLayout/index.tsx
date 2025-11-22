'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
// import DesktopMenu from '@/components/navigation/DesktopMenu'
// import MobileMenu from '@/components/navigation/MobileMenu'
import Footer from './Footer'
import DesktopMenu from './navigation/DesktopMenu'

export default function MasterLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <>
      <DesktopMenu />
      {/* <MobileMenu /> */}
      <main className='pt-[50px] min-h-screen'>{children}</main>
      <Footer />
    </>
  )
}
