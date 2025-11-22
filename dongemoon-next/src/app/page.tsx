'use client'

import { MiscButton } from 'common'
import { useTheme } from 'hooks'
import { useTranslations } from 'next-intl'
import MainLayout from './(main)/layout'

export default function HomePage() {
  const t = useTranslations('HomePage')
  const changeLanguage = (newLocale: string) => {
    document.cookie = `locale=${newLocale}`
    window.location.reload()
  }

  const { toggleTheme } = useTheme()

  return (
    <>
      <MainLayout>
        <h1>{t('title')}</h1>
        <MiscButton label='English 25' onClick={() => changeLanguage('en')} />
        <MiscButton label='Toggle Theme' onClick={toggleTheme} />
        <MiscButton label='فارسی 89' onClick={() => changeLanguage('fa')} />
      </MainLayout>
    </>
  )
}
