import React from 'react'
import clsx from 'clsx'
interface GridProps {
  children?: React.ReactNode
  className?: string
  margin?: string
  padding?: string
  width?: string
  height?: string
  smWidth?: string
  mdWidth?: string
  lgWidth?: string
  xlWidth?: string
  bgColor?: string
  onClick?: React.MouseEventHandler<HTMLDivElement>
  onBlur?: React.FocusEventHandler<HTMLDivElement>
}

const Grid: React.FC<GridProps> = ({
  children,
  className,
  margin,
  padding,
  width,
  height,
  smWidth,
  mdWidth,
  lgWidth,
  xlWidth,
  bgColor,
  onClick,
  onBlur,
}) => {
  const themeClass = 'bg-neutral-100 dark:bg-neutral-20'

  const classes = clsx(
    themeClass,
    margin,
    padding,
    width,
    height,
    smWidth,
    mdWidth,
    lgWidth,
    xlWidth,
    bgColor,
    className,
  )

  return (
    <div
      className={classes}
      onClick={onClick}
      onBlur={onBlur}
      role='grid'
      aria-label='Grid component'
    >
      {children}
    </div>
  )
}

export default Grid
