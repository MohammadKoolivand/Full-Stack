'use client'

import { useLocale } from 'next-intl'

export default function useDirection() {
  const locale = useLocale()
  const direction = locale === 'fa' ? 'rtl' : 'ltr'
  return { locale, direction }
}
