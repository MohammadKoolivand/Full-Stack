import { useState } from 'react'
import clsx from 'clsx'

type Variant = 'primary' | 'success' | 'error' | 'info' | 'warning' | 'default'

interface ToggleSwitchProps {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  readOnly?: boolean
  className?: string
  variant?: Variant
}

export default function ToggleSwitch({
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  readOnly = false,
  className,
  variant = 'primary',
}: ToggleSwitchProps) {
  const isControlled = checked !== undefined
  const [internalChecked, setInternalChecked] = useState(defaultChecked)
  const isActive = isControlled ? checked! : internalChecked

  const variantColors: Record<Variant, string> = {
    primary: 'bg-primary-40 dark:bg-primary-80',
    success: 'bg-success-40 dark:bg-success-80',
    error: 'bg-error-40 dark:bg-error-80',
    info: 'bg-info-40 dark:bg-info-80',
    warning: 'bg-warning-40 dark:bg-warning-80',
    default: 'bg-neutral-100 dark:bg-neutral-0',
  }

  const handleToggle = () => {
    if (disabled || readOnly) return

    const newValue = !isActive
    if (!isControlled) {
      setInternalChecked(newValue)
    }
    onChange?.(newValue)
  }

  return (
    <button
      role='switch'
      aria-checked={isActive}
      onClick={handleToggle}
      disabled={disabled}
      className={clsx(
        'relative w-14 h-[30px] min-w-[57px] rounded-full border border-neutral-99 transition-colors duration-300',
        isActive ? variantColors[variant] : variantColors['default'],
        disabled && 'opacity-50 cursor-not-allowed',
        className,
      )}
    >
      <span
        className={clsx(
          'absolute top-[1px] left-[1px] h-[26px] w-[26px] rounded-full bg-neutral-100 transition-all duration-[350ms] ease-[cubic-bezier(0.54,1.6,0.5,1)] shadow-[0_0_0_1px_hsla(0,0%,0%,0.1),_0_4px_0px_0_hsla(0,0%,0%,0.04),_0_4px_9px_hsla(0,0%,0%,0.13),_0_3px_3px_hsla(0,0%,0%,0.05)]',
          isActive && 'left-[27px]',
        )}
      />
    </button>
  )
}
