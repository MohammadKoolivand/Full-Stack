import MasterLayout from '@/components/masterLayout'
import React from 'react'

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <p>MainLayout</p>
      {/* <MasterLayout>{children}</MasterLayout> */}
      {children}
    </>
  )
}
