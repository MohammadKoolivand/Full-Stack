import type { Config } from 'tailwindcss'
import { palette } from './src/styles/palette'
import { fontSize } from './src/styles/fontSize'
import { toRgba } from './src/utils/helper'
import plugin from 'tailwindcss/plugin'

export default {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    fontFamily: {
      poppins: ['Poppins', 'IRANSans', 'sans-serif'],
      iransans: ['IRANSans', 'Poppins', 'sans-serif'],
      lamon: ['Lamon', 'Poppins', 'sans-serif'],
    },
    fontSize: fontSize,
    zIndex: {
      0: '0',
      1: '1',
      10: '10',
      40: '40',
      100: '100',
      999: '999',
      1000: '1000',
      2000: '2000',
      max: '9999',
    },
    borderWidth: {
      DEFAULT: '1px',
      0: '0',
      2: '2px',
      4: '4px',
      8: '8px',
    },
    boxShadow: {
      button: '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
      card: '0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)',
      none: 'none',
    },
    colors: {
      ...palette,
      transparent: 'transparent',
    },
  },
  plugins: [
    plugin(({ addBase, theme }) => {
      const lightPrimaryColor = theme('colors.primary.40') as string
      const lightSuccessColor = theme('colors.success.40') as string
      const lightErrorColor = theme('colors.error.40') as string
      const lightWarningColor = theme('colors.warning.40') as string
      const lightInfoColor = theme('colors.info.40') as string
      const darkPrimaryColor = theme('colors.primary.40') as string
      const darkSuccessColor = theme('colors.success.40') as string
      const darkErrorColor = theme('colors.error.40') as string
      const darkWarningColor = theme('colors.warning.40') as string
      const darkInfoColor = theme('colors.info.40') as string
      const lightDisableContained = theme('colors.neutral.10') as string
      const lightDisableOutlined = theme('colors.neutral.20') as string
      const darkDisable = theme('colors.neutral.90') as string

      addBase({
        ':root': {
          '--light-primary-hover': toRgba(lightPrimaryColor, 0.08),
          '--light-success-hover': toRgba(lightSuccessColor, 0.08),
          '--light-error-hover': toRgba(lightErrorColor, 0.08),
          '--light-warning-hover': toRgba(lightWarningColor, 0.08),
          '--light-info-hover': toRgba(lightInfoColor, 0.08),
          '--light-primary-active': toRgba(lightPrimaryColor, 0.12),
          '--light-success-active': toRgba(lightSuccessColor, 0.12),
          '--light-error-active': toRgba(lightErrorColor, 0.12),
          '--light-warning-active': toRgba(lightWarningColor, 0.12),
          '--light-info-active': toRgba(lightInfoColor, 0.12),
          '--dark-primary-hover': toRgba(darkPrimaryColor, 0.08),
          '--dark-success-hover': toRgba(darkSuccessColor, 0.08),
          '--dark-error-hover': toRgba(darkErrorColor, 0.08),
          '--dark-warning-hover': toRgba(darkWarningColor, 0.08),
          '--dark-info-hover': toRgba(darkInfoColor, 0.08),
          '--dark-primary-active': toRgba(darkPrimaryColor, 0.12),
          '--dark-success-active': toRgba(darkSuccessColor, 0.12),
          '--dark-error-active': toRgba(darkErrorColor, 0.12),
          '--dark-warning-active': toRgba(darkWarningColor, 0.12),
          '--dark-info-active': toRgba(darkInfoColor, 0.12),
          '--light-disable-contained': toRgba(lightDisableContained, 0.12),
          '--light-disable-outlined': toRgba(lightDisableOutlined, 0.12),
          '--dark-disable': toRgba(darkDisable, 0.12),
        },
      })
    }),
  ],
} satisfies Config
