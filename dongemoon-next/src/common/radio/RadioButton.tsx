import { FC, InputHTMLAttributes } from 'react'
import clsx from 'clsx'

interface RadioButtonProps extends InputHTMLAttributes<HTMLInputElement> {
  color?: 'primary' | 'secondary' | 'error' | 'success' | 'warning' | 'info'
  id?: string
  name?: string
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  value?: string | number
  label?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  className?: string
  testId?: string
}

const borderColorClasses: Record<NonNullable<RadioButtonProps['color']>, string> = {
  primary: 'border-primary-40',
  secondary: 'border-secondary-40',
  error: 'border-error-40',
  success: 'border-success-40',
  warning: 'border-warning-40',
  info: 'border-info-40',
}

const dotColorClasses: Record<NonNullable<RadioButtonProps['color']>, string> = {
  primary: 'after:bg-primary-40',
  secondary: 'after:bg-secondary-40',
  error: 'after:bg-error-40',
  success: 'after:bg-success-40',
  warning: 'after:bg-warning-40',
  info: 'after:bg-info-40',
}

const labelTextColor: Record<NonNullable<RadioButtonProps['color']>, string> = {
  primary: 'text-primary-40',
  secondary: 'text-gray-40',
  error: 'text-error-40',
  success: 'text-success-40',
  warning: 'text-warning-40',
  info: 'text-info-40',
}

const RadioButton: FC<RadioButtonProps> = ({
  color = 'primary',
  id,
  name,
  checked,
  defaultChecked,
  disabled = false,
  label,
  onChange,
  className,
  testId = 'radio-button',
  ...rest
}) => {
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
        defaultChecked={defaultChecked}
        type='radio'
        value={rest.value}
        onChange={onChange}
        data-testid={testId}
        disabled={disabled}
        className={clsx(
          'w-[20px] h-[20px] border-2 border-current rounded-full hover:cursor-pointer relative',
          disabled && 'hover:cursor-not-allowed opacity-50',
          borderColorClasses[color],
          'appearance-none checked:after:content-[""] checked:after:absolute checked:after:top-[8px] checked:after:left-[8px] checked:after:-translate-x-1/2 checked:after:-translate-y-1/2 checked:after:w-[12px] checked:after:h-[12px] checked:after:rounded-full',
          dotColorClasses[color],
        )}
        {...rest}
      />
      {label && <span className={clsx('text-[14px]', labelTextColor[color])}>{label}</span>}
    </label>
  )
}

export default RadioButton
