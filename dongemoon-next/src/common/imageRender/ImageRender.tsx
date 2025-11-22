import { useTheme } from '../hooks'
import React from 'react'
import { darkIconsMISC, lightIconsMISC } from '../assets'
import Image from 'next/image'
export interface ImageRenderProps {
  name: keyof typeof darkIconsMISC & keyof typeof lightIconsMISC
  width?: string
  height?: string
  onClick?: (event: React.MouseEvent<HTMLImageElement, MouseEvent>) => void
  onMouseDown?: () => void
  onMouseUp?: () => void
  onPointerDown?: (event: React.PointerEvent<HTMLImageElement>) => void
  onPointerUp?: (event: React.PointerEvent<HTMLImageElement>) => void
  onContextMenu?: (event: React.MouseEvent<HTMLImageElement>) => void
  className?: string
  altText?: string
}

const ImageRender: React.FC<ImageRenderProps> = ({
  name,
  width = '24',
  height = '24',
  onClick,
  onMouseDown,
  onMouseUp,
  onPointerDown,
  onPointerUp,
  onContextMenu,
  className = '',
  altText,
}) => {
  const LightSet = lightIconsMISC
  const DarkSet = darkIconsMISC
  const { isDark } = useTheme()

  const icon = isDark ? DarkSet[name] : LightSet[name]
  if (!icon) {
    // console.warn(`Icon "${name}" not found in the current set`)
    return null
  }

  return (
    <Image
      src={icon}
      alt={altText || name}
      className={`cursor-pointer transition-opacity hover:opacity-80 ${className}`}
      onClick={onClick}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onContextMenu={onContextMenu}
    />
  )
}

export default ImageRender
