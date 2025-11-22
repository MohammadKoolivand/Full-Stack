import { getLocale } from 'next-intl/server'
import { twMerge } from 'tailwind-merge'

const hexToRgba = (hex: string, alpha: number = 1): string => {
  const r: number = parseInt(hex.slice(1, 3), 16)
  const g: number = parseInt(hex.slice(3, 5), 16)
  const b: number = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

const rgbToRgba = (rgb: string, alpha: number = 1): string => {
  const rgbValues: RegExpMatchArray | null = rgb.match(/\d+/g)

  if (rgbValues) {
    return `rgba(${rgbValues.join(', ')}, ${alpha})`
  }

  throw new Error('Invalid RGB format')
}

const toRgba = (color: string, alpha: number = 1): string => {
  if (color.startsWith('#')) {
    return hexToRgba(color, alpha)
  } else if (color.startsWith('rgb')) {
    return rgbToRgba(color, alpha)
  }
  return color
}
export { toRgba }

function validNationalCode(input: string) {
  if (
    !/^\d{10}$/.test(input) ||
    input == '0000000000' ||
    input == '1111111111' ||
    input == '2222222222' ||
    input == '3333333333' ||
    input == '4444444444' ||
    input == '5555555555' ||
    input == '6666666666' ||
    input == '7777777777' ||
    input == '8888888888' ||
    input == '9999999999'
  )
    return false
  const check = parseInt(input[9])
  let sum = 0
  let i
  for (i = 0; i < 9; ++i) {
    sum += parseInt(input[i]) * (10 - i)
  }
  sum %= 11
  return (sum < 2 && check == sum) || (sum >= 2 && check + sum == 11)
}
export { validNationalCode }

function validSheba(sheba: string) {
  if (/^(?:IR)(?=.{24}$)[0-9]*$/.test(sheba)) {
    return true
  }
  return false
}
export { validSheba }

function validMobile(mobile: string) {
  if (/^09[0-9]{9}$/.test(mobile) && mobile.length === 11) {
    return true
  }
  if (/^\+989[0-9]{9}$/.test(mobile) && mobile.length === 13) {
    return true
  }
  return false
}
export { validMobile }

function validEmail(email: string) {
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/gi.test(email)) {
    return true
  }
  return false
}
export { validEmail }

function validCardNo(cardNo: string) {
  if (/^(?:IR)(?=.{24}$)[0-9]*$/.test(cardNo)) {
    return true
  }
  return false
}
export { validCardNo }

const addCommas = (val: string): string => {
  val = val.toString().replace(/,/g, '')
  let y = val.replace(/\B(?=([\u06F0-\u06F90-9]{3})+(?![\u06F0-\u06F90-9]))/g, ',')
  y = y.charAt(y.length - 1) === ',' ? y.slice(0, y.length - 1) : y
  y = y.charAt(0) === ',' ? y.slice(1, y.length) : y
  return y
}
export { addCommas }

export function clsxMerge(...classes: (string | undefined | false)[]) {
  return twMerge(classes.filter(Boolean).join(' '))
}

export const getPaddingClass = (level: number) => {
  const px = Math.min(level * 5, 40)
  return `pl-${px}`
}

export async function getLocalizations() {
  const locale = await getLocale()
  const direction = locale === 'fa' ? 'rtl' : 'ltr'
  return { direction, lang: locale }
}
