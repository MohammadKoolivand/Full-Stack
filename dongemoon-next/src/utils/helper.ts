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
