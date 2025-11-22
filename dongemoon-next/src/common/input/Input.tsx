import clsx from 'clsx'
import React, { CSSProperties, useEffect, useState } from 'react'
import { ImageRender } from '../imageRender'
import { useDirection } from '../hooks'
export interface InputProps {
  testId?: string
  dir?: CSSProperties['direction']
  focused?: boolean
  className?: string
  errorMessage?: string
  inputMode?: 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url'
  innerError?: string
  autoComplete?: string
  label?: string
  value?: string
  type?: 'text' | 'password' | 'number'
  textAlign?: CSSProperties['textAlign']
  max?: string | number
  min?: string | number
  maxLength?: number
  fontSize?: string
  minLength?: number
  required?: boolean
  color?: string
  name?: string
  disabled?: boolean
  readOnly?: boolean
  placeholder?: string
  ariaLabel?: string
  ariaPressed?: boolean
  forwardedRef?: React.Ref<HTMLInputElement>
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void
  onFocus?: (e: React.FocusEvent<HTMLInputElement, Element>) => void
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void
}

const Input = React.forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    ariaLabel,
    ariaPressed,
    className,
    testId,
    label,
    type = 'text',
    required,
    readOnly,
    value,
    disabled,
    dir,
    placeholder,
    inputMode,
    errorMessage,
    max,
    min,
    maxLength,
    minLength,
    name,
    color,
    textAlign,
    onChange,
    onFocus,
    onBlur,
    onKeyDown,
  } = props
  const { direction } = useDirection()
  const [innerState, setInnerState] = useState<string>(value || '')
  const [isFocused, setIsFocused] = useState<boolean>(false)
  const [active, setActive] = useState<boolean>(false)
  const [innerType, setInnerType] = useState<'number' | 'text' | 'password'>(type)

  useEffect(() => {
    setInnerState(value ? value : '')
    if (![undefined, null, '', 0].includes(value)) {
      setIsFocused(true)
    }
  }, [value])

  const onBlurHandler = (e: React.FocusEvent<HTMLInputElement>) => {
    const value: string = e.target.value
    setActive(false)
    if (value.length === 0) {
      setIsFocused(false)
    }
    if (onBlur) onBlur(e)
  }

  const onFocusHandler = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    setActive(true)
    setIsFocused(true)
    if (onFocus) onFocus(e)
  }

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInnerState(e.target.value)
    if (disabled || readOnly) return
    if (onChange) onChange(e)
  }

  const onKeyDownHandler = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const key = e.key

    if (type === 'number') {
      const currentValue = e.currentTarget.value
      if (['Backspace', 'ArrowLeft', 'ArrowRight', 'Delete', 'Tab'].includes(key)) return
      if (!/^[0-9+]$/.test(key)) e.preventDefault()
      if (currentValue.length >= 11) e.preventDefault()
    }

    if (onKeyDown) onKeyDown(e)
  }

  const borderClass = clsx({
    'border border-neutral-99 dark:border-neutral-70': disabled,
    'border-2 border-error-40 dark:border-error-80':
      errorMessage && errorMessage.length > 0 && !disabled,
    'border-2 border-primary-40 dark:border-primary-80': active && !errorMessage && !disabled,
    'border border-neutral-30 dark:border-neutral-90': !active && !errorMessage && !disabled,
  })

  return (
    <div
      onClick={() => {
        if (!disabled) {
          if (ref && typeof ref !== 'function') {
            ref.current?.focus?.()
          }
          setIsFocused(true)
          setActive(true)
        }
      }}
      className={clsx('relative w-full border-none', className)}
    >
      <fieldset
        className={clsx(
          'px-[8px] h-[48px] rounded absolute bottom-0 right-0 left-0 m-0 pointer-events-none min-w-[0%] text-right',
          borderClass,
        )}
      >
        {label && (
          <legend
            className={clsx('transition-all duration-200 ease-in-out ', {
              'text-end w-auto overflow-hidden text-[12px] invisible px-[7px] py-0': isFocused,
              'float-none w-auto overflow-hidden block text-[0.75em] invisible max-w-[0.01px] transition-all duration-[50ms] ease-[cubic-bezier(0,0,0.2,1)] whitespace-nowrap p-0':
                !isFocused,
            })}
          >
            {<span className='text-error-40'>{label}</span>}
            {required && <span className='text-error-40'>*</span>}
          </legend>
        )}
      </fieldset>
      {label && (
        <label
          className={clsx(
            ' absolute z-[1] transition-all duration-200 ease-[cubic-bezier(0.075,0.82,0.165,1)] overflow-hidden text-ellipsis',
            {
              'text-subtitle top-[-9px] left-[16px] right-0': isFocused && direction === 'ltr',
              'text-subtitle top-[-10px] right-[16px] left-0': isFocused && direction === 'rtl',
              'text-body top-[9px] left-[16px]': !isFocused && direction === 'ltr',
              'text-body top-[8px] right-[16px]': !isFocused && direction === 'rtl',
            },
          )}
        >
          <span
            onClick={() => {
              if (ref && typeof ref !== 'function') {
                ref.current?.focus?.()
              }
              setIsFocused(true)
              setActive(true)
            }}
            className={clsx({
              'text-neutral-99': disabled,
              'text-error-40 dark:text-neutral-90': !disabled && errorMessage,
              'text-primary-40 dark:text-neutral-90': !disabled && !errorMessage && active,
              'text-neutral-30 dark:text-neutral-90': !disabled && !errorMessage && !active,
            })}
          >
            {label}
          </span>
          {required && <span className='text-error-40'>*</span>}
        </label>
      )}
      <input
        data-testid={testId || 'input'}
        aria-label={ariaLabel || label}
        aria-disabled={disabled}
        aria-pressed={ariaPressed}
        readOnly={readOnly}
        ref={ref}
        title={innerState && type !== 'password' ? innerState.toString() : ''}
        name={name}
        role='textbox'
        className={clsx(
          'rounded bg-transparent placeholder:text-[14px] px-[16px] text-[14px] placeholder:text-neutral-30 dark:placeholder:text-neutral-90 h-[40px]  w-full border-none outline-none',
          errorMessage && errorMessage.length > 0 && !disabled && 'placeholder:text-error-40',
          disabled ? 'text-neutral-99' : 'text-neutral-30 dark:text-neutral-90',
          innerState && (direction === 'ltr' ? 'pr-[48px]' : 'pl-[48px]'),
        )}
        inputMode={inputMode}
        autoComplete={'new-password'}
        color={color}
        value={innerState}
        type={innerType}
        maxLength={maxLength}
        max={max}
        min={min}
        minLength={minLength}
        dir={dir}
        placeholder={isFocused ? placeholder : ''}
        disabled={disabled}
        onChange={onChangeHandler}
        onBlur={onBlurHandler}
        onFocus={onFocusHandler}
        onKeyDown={onKeyDownHandler}
        onInvalid={(e) => e.preventDefault()}
      />
      {innerState && !disabled && !readOnly && (
        <ImageRender
          name={errorMessage ? 'errorCircle' : 'clearValue'}
          className={clsx(
            'absolute cursor-pointer top-[8px]',
            direction === 'ltr' ? 'right-[12px]' : 'left-[12px]',
          )}
          onClick={(event) => {
            event.stopPropagation()
            setActive(false)
            setInnerState('')
            setIsFocused(false)
            onChange?.({
              target: { value: '' },
            } as React.ChangeEvent<HTMLInputElement>)
          }}
        />
      )}
      {innerState && !disabled && type === 'password' && (
        <ImageRender
          className={clsx(
            'absolute top-[7px]',
            direction === 'ltr' ? 'right-[42px]' : 'left-[42px]',
          )}
          name={innerType === 'password' ? 'hidePass' : 'showPass'}
          onClick={() => setInnerType(innerType === 'password' ? 'text' : 'password')}
        />
      )}
      {errorMessage && errorMessage.length > 0 && (
        <p
          style={{ textAlign }}
          className={clsx(
            'text-[12px]  absolute px-[16px]',
            disabled ? 'text-neutral-99 dark:text-neutral-70' : 'text-error-40 dark:text-error-80',
          )}
        >
          {errorMessage}
        </p>
      )}
    </div>
  )
})

export default Input
