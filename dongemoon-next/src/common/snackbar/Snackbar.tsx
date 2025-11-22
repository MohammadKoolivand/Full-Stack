import clsx from 'clsx'
import { motion } from 'framer-motion'
import React, { useEffect } from 'react'

type SnackbarProps = {
  type?: 'primary' | 'success' | 'error' | 'warning' | 'info' | 'default'
  position?:
    | 'top-left'
    | 'top-right'
    | 'bottom-left'
    | 'bottom-right'
    | 'top-center'
    | 'bottom-center'
  duration?: number
  onClose: () => void
  children: React.ReactNode
  className?: string
}

const snackbarStyles: Record<NonNullable<SnackbarProps['type']>, string> = {
  primary: 'bg-primary-100 dark:bg-primary-0 text-white',
  success: 'bg-success-100 dark:bg-success-0 text-white',
  error: 'bg-error-100 dark:bg-error-0 text-white',
  warning: 'bg-warning-100 dark:bg-warning-0 text-black',
  info: 'bg-info-100 dark:bg-info-0 text-white',
  default: 'bg-neutral-100 dark:bg-neutral-0 text-white',
}

const Snackbar: React.FC<SnackbarProps> = ({
  type = 'default',
  position,
  duration = 2000,
  className,
  onClose,
  children,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  return (
    <motion.div
      className={clsx(
        'fixed p-4 rounded-lg shadow-card w-80 z-max',
        snackbarStyles[type],
        className,
        {
          'bottom-2 left-2': position === 'bottom-left',
          'top-2 left-2': position === 'top-left',
          'bottom-2 right-2': position === 'bottom-right',
          'top-2 right-2': position === 'top-right',
          'bottom-2 left-1/2': position === 'bottom-center',
          'top-2 left-1/2': position === 'top-center',
        },
        {
          'transform -translate-x-1/2': position === 'bottom-center' || position === 'top-center',
        },
      )}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  )
}

export default Snackbar
