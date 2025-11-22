import React from 'react'

interface TooltipProps {
  children: React.ReactNode
  title?: string
  classes?: {
    root: string
  }
  position?: 'top' | 'bottom'
}

export default function Tooltip({ children, title, position = 'top', classes }: TooltipProps) {
  return (
    <div className={`relative inline-block group ${classes?.root || ''}`}>
      {children}

      <div
        className={`
           absolute z-10 w-max px-2 py-1 rounded bg-black text-white text-sm
             opacity-0 group-hover:opacity-100 transition-opacity duration-300
          ${position === 'top' ? 'bottom-full mb-2 left-1/2 -translate-x-1/2' : ''}
             ${position === 'bottom' ? 'top-full mt-2 left-1/2 -translate-x-1/2' : ''}
           `}
      >
        <p className=' text-white text-sm'>{title}</p>
      </div>
    </div>
  )
}
