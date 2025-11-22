import { FC, InputHTMLAttributes, useEffect, useRef } from 'react'
import clsx from 'clsx'

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  color?: 'primary' | 'secondary' | 'error' | 'success' | 'warning' | 'info'
  id?: string
  name?: string
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  readOnly?: boolean
  value?: string | number
  indeterminate?: boolean
  label?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  className?: string
  testId?: string
}

const colorCheckedClasses: Record<NonNullable<CheckboxProps['color']>, string> = {
  primary: 'checked:bg-primary-40 border-primary-40',
  secondary: 'checked:bg-secondary-40 border-secondary-40',
  error: 'checked:bg-error-40 border-error-40',
  success: 'checked:bg-success-40 border-success-40',
  warning: 'checked:bg-warning-40 border-warning-40',
  info: 'checked:bg-info-40 border-info-40',
}

const colorIndeterminateClasses: Record<NonNullable<CheckboxProps['color']>, string> = {
  primary: 'bg-primary-40 border-primary-40',
  secondary: 'bg-secondary-40 border-secondary-40',
  error: 'bg-error-40 border-error-40',
  success: 'bg-success-40 border-success-40',
  warning: 'bg-warning-40 border-warning-40',
  info: 'bg-info-40 border-info-40',
}

const checkmarkColorClasses: Record<NonNullable<CheckboxProps['color']>, string> = {
  primary: 'checked:after:text-primary-100',
  secondary: 'checked:after:text-gray-100',
  error: 'checked:after:text-error-100',
  success: 'checked:after:text-success-100',
  warning: 'checked:after:text-warning-100',
  info: 'checked:after:text-info-100',
}

const indeterminateColorClasses: Record<NonNullable<CheckboxProps['color']>, string> = {
  primary: 'after:bg-primary-100',
  secondary: 'after:bg-gray-100',
  error: 'after:bg-error-100',
  success: 'after:bg-success-100',
  warning: 'after:bg-warning-100',
  info: 'after:bg-info-100',
}

const labelTextColor: Record<NonNullable<CheckboxProps['color']>, string> = {
  primary: 'text-primary-40',
  secondary: 'text-gray-40',
  error: 'text-error-40',
  success: 'text-success-40',
  warning: 'text-warning-40',
  info: 'text-info-40',
}

const CheckBox: FC<CheckboxProps> = ({
  color = 'primary',
  id,
  name,
  checked,
  defaultChecked,
  disabled = false,
  readOnly = false,
  indeterminate = false,
  label,
  onChange,
  className,
  testId = 'checkbox',
  ...rest
}) => {
  const checkboxRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = indeterminate
    }
  }, [indeterminate])

  return (
    <label
      htmlFor={id}
      className={clsx(
        'flex items-center gap-2 hover:cursor-pointer',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      <input
        id={id}
        name={name}
        checked={checked}
        ref={checkboxRef}
        defaultChecked={defaultChecked}
        type='checkbox'
        data-testid={testId}
        disabled={disabled}
        readOnly={readOnly}
        onClick={(e) => {
          if (readOnly) {
            e.preventDefault()
            e.stopPropagation()
          }
        }}
        onKeyDown={(e) => {
          if (readOnly && (e.key === ' ' || e.key === 'Enter')) {
            e.preventDefault()
            e.stopPropagation()
          }
        }}
        onChange={(e) => {
          if (!readOnly && !disabled && onChange) {
            onChange(e)
          }
        }}
        className={clsx(
          'w-[24px] h-[24px] border-2 rounded-sm hover:cursor-pointer focus:outline-none focus:ring-0 relative',
          disabled && 'hover:cursor-not-allowed opacity-50',
          checkmarkColorClasses[color],
          indeterminate
            ? [
                indeterminateColorClasses[color],
                colorIndeterminateClasses[color],
                'appearance-none',
                'after:content-[""]',
                'after:absolute',
                'after:top-[9px]',
                'after:left-[3px]',
                'after:w-[16px]',
                'after:h-[3px]',
                'after:rounded-sm',
              ]
            : [
                colorCheckedClasses[color],
                'appearance-none checked:after:content-["✓"] checked:after:absolute checked:after:top-[1px] checked:after:left-[4px] checked:after:text-[16px] checked:after:font-bold checked:after:transform checked:after:rotate-[5deg] checked:after:scale-[1.3]',
              ],
        )}
        {...rest}
      />
      {label && <span className={clsx(' font-[14px]', labelTextColor[color])}>{label}</span>}
    </label>
  )
}

export default CheckBox
