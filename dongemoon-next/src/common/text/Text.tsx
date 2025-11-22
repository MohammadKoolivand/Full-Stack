import clsx from 'clsx'
import { ElementType, FC } from 'react'

export interface TypographyProps {
  testId?: string
  className?: string
  ariaLabel?: string
  ariaPressed?: boolean
  children: React.ReactNode
  component?: ElementType
  variant?: 'h1' | 'title1' | 'title2' | 'body' | 'subtitle'
  color?: 'primary' | 'error' | 'warning' | 'info' | 'success' | 'text' | 'default'
}

const variantClasses: Record<NonNullable<TypographyProps['variant']>, string> = {
  h1: ' text-h1 font-bold',
  title1: ' text-title1 font-medium',
  title2: ' text-title2 font-medium',
  body: ' text-body font-medium',
  subtitle: ' text-subtitle font-regular',
}

const colorClasses: Record<NonNullable<TypographyProps['color']>, string> = {
  primary: 'text-primary-40 dark:text-primary-80',
  error: 'text-error-40 dark:text-error-80',
  warning: 'text-warning-40 dark:text-warning-80',
  info: 'text-info-40 dark:text-info-80',
  success: 'text-success-40 dark:text-success-80',
  text: 'text-neutral-40 dark:text-neutral-80',
  default: 'text-[#000] dark:text-[#fff]',
}

const Typography: FC<TypographyProps> = ({
  children,
  variant = 'body',
  component: Tag,
  testId,
  className,
  ariaLabel,
  ariaPressed,
  color = 'default',
}) => {
  const variantClass = variantClasses[variant] || ''
  const colorClass = colorClasses[color] || ''
  if (!Tag) {
    if (variant.startsWith('h')) {
      Tag = variant as ElementType
    } else if (['title1', 'title2'].includes(variant)) {
      Tag = 'h6'
    } else if (['body', 'subtitle'].includes(variant)) {
      Tag = 'p'
    } else {
      Tag = 'span'
    }
  }
  return (
    <Tag
      className={clsx(`${variantClass} ${colorClass}`, className)}
      data-testid={testId || 'text'}
      aria-label={ariaLabel || 'label'}
      aria-pressed={ariaPressed}
    >
      {children}
    </Tag>
  )
}

export default Typography
