import React from 'react'
import { clsxMerge } from '../utils'

type ButtonProps = {
  testId?: string
  type?: 'submit' | 'reset' | 'button'
  label?: string
  onClick?: (
    event: React.MouseEvent<HTMLButtonElement> | React.TouchEvent<HTMLButtonElement>,
  ) => void
  margin?: string

  className?: string
  fullWidth?: boolean
  disabled?: boolean

  endIcon?: React.ReactNode
  startIcon?: React.ReactNode

  variant?: 'contained' | 'outlined' | 'text'
  color?: 'primary' | 'error' | 'success' | 'warning' | 'info'
  size?: 'small' | 'medium'

  ariaLabel?: string
  ariaPressed?: boolean
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  margin,
  endIcon,
  startIcon,
  className = '',
  fullWidth,
  disabled = false,
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  ariaLabel,
  ariaPressed,
  testId,
  type,
}) => {
  const baseClasses =
    'min-w-max gap-1 items-center justify-center flex font-poppins transition-all relative overflow-hidden'
  const borderRadiusClass = label ? 'rounded-3xl px-[24px]' : 'rounded-[8px] px-[8px]'
  const fullWidthButton = fullWidth ? 'w-full' : ''
  const sizeClasses = {
    small: 'px-[20px] h-[36px] text-subtitle',
    medium: 'px-[24px] h-[40px] text-body',
  }

  const disabledClasses = {
    contained:
      'bg-[var(--light-disable-contained)] text-neutral-90 cursor-not-allowed dark:bg-[var(--dark-disable)]',
    outlined:
      'border border-[var(--light-disable-outlined)] text-neutral-90 cursor-not-allowed dark:border-[var(--dark-disable)] ',
    text: 'text-neutral-90 cursor-not-allowed',
  }

  const colorVariants = {
    contained: {
      primary: 'bg-primary-40 text-neutral-100 dark:bg-primary-80 dark:text-primary-20',
      error: 'bg-error-40 text-neutral-100 dark:bg-error-80 dark:text-error-20',
      success: 'bg-success-40 text-neutral-100 dark:bg-success-80 dark:text-success-20',
      warning: 'bg-warning-40 text-neutral-100 dark:bg-warning-80 dark:text-warning-20',
      info: 'bg-info-40 text-neutral-100 dark:bg-info-80 dark:text-info-20',
    },
    outlined: {
      primary:
        'border border-primary-40 text-primary-40 dark:text-primary-80 dark:border-primary-80',
      error: 'border border-error-40 text-error-40 dark:text-error-80 dark:border-error-80',
      success:
        'border border-success-40 text-success-40 dark:text-success-80 dark:border-success-80',
      warning:
        'border border-warning-40 text-warning-40 dark:text-warning-80 dark:border-warning-80',
      info: 'border border-info-40 text-info-40 dark:text-info-80 dark:border-info-80',
    },
    text: {
      primary: 'text-primary-40 dark:text-primary-80',
      error: 'text-error-40 dark:text-error-80',
      success: 'text-success-40 dark:text-success-80',
      warning: 'text-warning-40 dark:text-warning-80',
      info: 'text-info-40 dark:text-info-80',
    },
  }

  const containedInteractions =
    'hover:before:content-[""] hover:before:absolute hover:before:inset-0 hover:before:bg-[rgba(255,_255,_255,_0.08)] hover:before:pointer-events-none hover:shadow-button active:before:content-[""] active:before:absolute active:before:inset-0 active:before:bg-[rgba(255,_255,_255,_0.12)] active:before:pointer-events-none active:shadow-none focus:outline-none'

  const interactionVariants = {
    contained: {
      primary: containedInteractions,
      error: containedInteractions,
      success: containedInteractions,
      warning: containedInteractions,
      info: containedInteractions,
    },
    outlined: {
      primary:
        'hover:bg-[var(--light-primary-hover)] active:bg-[var(--light-primary-active)] dark:hover:bg-[var(--dark-primary-hover)] dark:active:bg-[var(--dark-primary-active)]',
      error:
        'hover:bg-[var(--light-error-hover)] active:bg-[var(--light-error-active)] dark:hover:bg-[var(--dark-error-hover)] dark:active:bg-[var(--dark-error-active)]',
      success:
        'hover:bg-[var(--light-success-hover)] active:bg-[var(--light-success-active)] dark:hover:bg-[var(--dark-success-hover)] dark:active:bg-[var(--dark-success-active)]',
      warning:
        'hover:bg-[var(--light-warning-hover)] active:bg-[var(--light-warning-active)] dark:hover:bg-[var(--dark-warning-hover)] dark:active:bg-[var(--dark-warning-active)]',
      info: 'hover:bg-[var(--light-info-hover)] active:bg-[var(--light-info-active)] dark:hover:bg-[var(--dark-info-hover)] dark:active:bg-[var(--dark-info-active)]',
    },
    text: {
      primary:
        'hover:bg-[var(--light-primary-hover)] active:bg-[var(--light-primary-active)] dark:hover:bg-[var(--dark-primary-hover)] active:bg-[var(--dark-primary-active)]',
      error:
        'hover:bg-[var(--light-error-hover)] active:bg-[var(--light-error-active)] dark:hover:bg-[var(--dark-error-hover)] active:bg-[var(--dark-error-active)]',
      success:
        'hover:bg-[var(--light-success-hover)] active:bg-[var(--light-success-active)] dark:hover:bg-[var(--dark-success-hover)] active:bg-[var(--dark-success-active)]',
      warning:
        'hover:bg-[var(--light-warning-hover)] active:bg-[var(--light-warning-active)] dark:hover:bg-[var(--dark-warning-hover)] active:bg-[var(--dark-warning-active)]',
      info: 'hover:bg-[var(--light-info-hover)] active:bg-[var(--light-info-active)] dark:hover:bg-[var(--dark-info-hover)] active:bg-[var(--dark-info-active)]',
    },
  }

  const finalClasses = clsxMerge(
    baseClasses,
    fullWidthButton,
    borderRadiusClass,
    sizeClasses[size],
    disabled && disabledClasses[variant],
    !disabled && colorVariants[variant]?.[color],
    !disabled && interactionVariants[variant]?.[color],
    className,
  )

  return (
    <button
      data-testid={testId || 'button'}
      onClick={onClick}
      type={type || 'button'}
      disabled={disabled}
      style={{ margin }}
      className={finalClasses}
      aria-label={ariaLabel || label}
      aria-disabled={disabled}
      aria-pressed={ariaPressed}
    >
      {startIcon && <span className='relative inline-block align-middle z-10'>{startIcon}</span>}
      {label && (
        <span className='font-poppins inline-block align-middle relative z-10 min-w-max'>
          {label}
        </span>
      )}
      {endIcon && <span className='relative inline-block align-middle z-10'>{endIcon}</span>}
    </button>
  )
}

export default Button
