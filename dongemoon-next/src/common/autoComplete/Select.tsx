/* eslint-disable @typescript-eslint/no-explicit-any */
import clsx from 'clsx'
import { useOutsideClick, useDirection } from '../hooks'
import React, { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react'
import ImageViewer from '../imageRender/ImageViewer'

export interface SelectProps<T> {
  testId?: string
  className?: string
  errorMessage?: string
  inputMode?: 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url'
  autoComplete?: string
  label?: string
  defaultValue?: any
  value?: any
  valueKey: keyof T
  labelKey: keyof T | (keyof T)[]
  max?: string | number
  min?: string | number
  options?: T[]
  maxLength?: number
  minLength?: number
  openPane?: boolean
  required?: boolean
  name?: string
  disabled?: boolean
  readOnly?: boolean
  placeholder?: string
  ariaLabel?: string
  ariaPressed?: boolean
  setOpenPane: (value: boolean) => void
  outerSetSearchValue?: Dispatch<SetStateAction<string>>
  onChange?: (value: any, item: T | null) => void
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void
  onFocus?: (e: React.FocusEvent<HTMLInputElement, Element>) => void
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void
  onKeyUp?: (e: React.KeyboardEvent<HTMLInputElement>) => void
}

const Select = <T extends Record<string, any>>({
  ariaLabel,
  ariaPressed,
  className,
  testId,
  label,
  required,
  readOnly,
  value,
  options,
  defaultValue,
  valueKey,
  labelKey,
  disabled,
  placeholder,
  inputMode,
  errorMessage,
  max,
  min,
  maxLength,
  minLength,
  name,
  openPane,
  outerSetSearchValue,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  setOpenPane,
  onKeyUp,
}: SelectProps<T>) => {
  const { direction } = useDirection()
  const selectRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const highlightedItemRef = useRef<HTMLLIElement | null>(null)
  const SELECT_ID = `misc-select-${Math.floor(Math.random() * 10000 + 1)}`
  const SELECT_NAME = name ? name : SELECT_ID
  const FIELDSET_ID = `misc-select-fieldset-${Math.floor(Math.random() * 10000 + 1)}`
  const [labelValue, setLabelValue] = useState<string>('')
  const [isFocused, setIsFocused] = useState<boolean>(false)
  const [active, setActive] = useState<boolean>(false)
  const [selectedItemLabel, setSelectedItemLabel] = useState<string>('')
  const [innerValue, setInnerValue] = useState<any>(value || null)
  const [isSelectedItem, setIsSelectedItem] = useState<boolean>(false)
  const [selectedItemKey, setSelectedItemKey] = useState<any>(null)
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null)
  const [list, setList] = useState<T[]>([])
  const [searchValue, setSearchValue] = useState<string>('')

  useEffect(() => {
    if (innerValue !== undefined && innerValue !== null && innerValue !== '') {
      setIsFocused(true)
    }
  }, [innerValue])

  useEffect(() => {
    if (highlightedItemRef.current) {
      highlightedItemRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      })
    }
  }, [highlightedIndex])

  useEffect(() => {
    let tempList: T[] = []
    if (options) {
      tempList = options
    }

    const valToFind = defaultValue !== undefined ? defaultValue : value

    if (valToFind === '') {
      setLabelValue('')
      setInnerValue(null)
      setSelectedItemKey(null)
      setSelectedItemLabel('')
      setIsSelectedItem(false)
    }

    if (valToFind != undefined && valToFind !== '') {
      tempList.forEach((item, idx) => {
        if (item[valueKey] == valToFind) {
          setInnerValue(item[valueKey])
          setLabelValue(getLabel(item))
          setSelectedItemKey(item[valueKey])
          setSelectedItemLabel(getLabel(item))
          setIsSelectedItem(true)
          setHighlightedIndex(idx)
        }
      })
    } else {
      setInnerValue(null)
      // setLabelValue('')
      setIsSelectedItem(false)
    }
  }, [defaultValue, value, options])

  useOutsideClick(selectRef, () => {
    setOpenPane(false)
    setActive(false)
    setHighlightedIndex(null)
    if (innerValue === undefined || innerValue === null) {
      setIsFocused(false)
    }
  })

  useEffect(() => {
    setSearchValue('')
  }, [openPane])

  const onBlurHandler = (e: React.FocusEvent<HTMLInputElement>) => {
    if (openPane) return
    if (e.target.value === '') {
      setIsFocused(false)
      setInnerValue(null)
      setLabelValue('')
      setIsSelectedItem(false)
      setSelectedItemLabel('')
      if (onChange) {
        onChange?.(null as T[keyof T], null)
      }
      return
    }
    if (selectedItemLabel != e.target.value) {
      setLabelValue(selectedItemLabel)
      setInnerValue(selectedItemKey)
      setIsSelectedItem(false)
    }
    setActive(false)
    if (onBlur) {
      onBlur(e)
    }
  }

  const onFocusHandler = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    setActive(true)
    setOpenPane(true)
    setIsFocused(true)
    if (onFocus) {
      onFocus(e)
    }
  }

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value)
    setLabelValue(e.target.value)
    setInnerValue(e.target.value)
    if (disabled || readOnly) return
  }

  const onKeyDownHandler = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!openPane) return
    if (onKeyDown) {
      onKeyDown(e)
    }
  }

  const onKeyUpHandler = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!openPane) return
    if (onKeyUp) {
      onKeyUp(e)
    }
  }

  const getLabel = (item: T): string => {
    if (Array.isArray(labelKey)) {
      return labelKey.map((key) => item[key]).join(' ')
    }
    return item[labelKey]?.toString() ?? ''
  }

  useEffect(() => {
    if (outerSetSearchValue !== undefined) outerSetSearchValue(searchValue)
  }, [searchValue])

  useEffect(() => {
    if (outerSetSearchValue !== undefined) outerSetSearchValue(searchValue)
  }, [searchValue])

  const SelectItemHandler = (item: T) => {
    if (item) {
      setLabelValue(getLabel(item))
      setInnerValue(item[valueKey])
      setOpenPane(false)
      setActive(false)
      setSelectedItemKey(item[valueKey])
      setSelectedItemLabel(getLabel(item))
      setIsSelectedItem(true)
      if (onChange) {
        onChange(item[valueKey], item)
      }
    }
  }
  const borderClass = clsx({
    'border border-neutral-99 dark:border-neutral-70': disabled,
    'border-2 border-error-40 dark:border-error-80':
      errorMessage && errorMessage.length > 0 && !disabled,
    'border-2 border-primary-40 dark:border-primary-80': active && !errorMessage && !disabled,
    'border border-neutral-30 dark:border-neutral-90': !active && !errorMessage && !disabled,
  })

  async function createList() {
    let tempList: T[] = []
    const searchResult: T[] = []

    if (options) {
      tempList = options
    }

    if (searchValue) {
      await options?.forEach((item: T) => {
        const val: string = getLabel(item)
        if (val.includes(searchValue)) {
          searchResult.push(item)
        }
      })
      tempList = searchResult
    }
    setList([...tempList])
  }

  useEffect(() => {
    createList()
  }, [searchValue, JSON.stringify(options)])

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (!openPane || !options || options.length === 0) return

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setHighlightedIndex((prev) => {
          const next = prev === null ? 0 : (prev + 1) % options.length
          return next
        })
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setHighlightedIndex((prev) => {
          const next =
            prev === null ? options.length - 1 : (prev - 1 + options.length) % options.length
          return next
        })
      } else if (e.key === 'Enter' && highlightedIndex !== null) {
        e.preventDefault()
        SelectItemHandler(options[highlightedIndex])
      } else if (e.key === 'Escape') {
        e.preventDefault()
        setOpenPane(false)
        setHighlightedIndex(null)
      }
    }

    document.addEventListener('keydown', handleGlobalKeyDown)
    return () => {
      document.removeEventListener('keydown', handleGlobalKeyDown)
    }
  }, [openPane, options, highlightedIndex])

  return (
    <div ref={selectRef} className={clsx('relative w-full border-none', className)}>
      <fieldset
        className={clsx(
          'px-[8px] h-[48px] rounded absolute bottom-0 right-0 left-0 m-0 pointer-events-none min-w-[0%] text-right',
          borderClass,
        )}
        id={FIELDSET_ID}
      >
        {label && (
          <legend
            className={clsx('transition-all duration-200 ease-in-out font-poppins', {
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
          onClick={() => {
            if (!disabled) {
              setActive(true)
              setOpenPane(true)
              setIsFocused(true)
              inputRef.current?.focus()
            }
          }}
          className={clsx(
            'font-poppins absolute z-[1] transition-all duration-200 ease-[cubic-bezier(0.075,0.82,0.165,1)] overflow-hidden text-ellipsis',
            {
              'text-subtitle top-[-8px] left-[16px] right-0': isFocused && direction === 'ltr',
              'text-subtitle top-[-8px] right-[16px] left-0': isFocused && direction === 'rtl',
              'text-body top-[9px] left-[16px]': !isFocused && direction === 'ltr',
              'text-body top-[9px] right-[16px]': !isFocused && direction === 'rtl',
            },
          )}
        >
          {
            <span
              className={clsx({
                'text-neutral-99': disabled,
                'text-error-40 dark:text-neutral-90': !disabled && errorMessage,
                'text-primary-40 dark:text-neutral-90': !disabled && !errorMessage && active,
                'text-neutral-30 dark:text-neutral-90': !disabled && !errorMessage && !active,
              })}
            >
              {label}
            </span>
          }
          {required && <span className='text-error-40'>*</span>}
        </label>
      )}
      <input
        data-testid={testId || 'select'}
        aria-label={ariaLabel || label}
        aria-disabled={disabled}
        aria-pressed={ariaPressed}
        readOnly={readOnly}
        id={SELECT_ID}
        ref={inputRef}
        value={labelValue}
        title={labelValue ? labelValue.toString() : ''}
        name={SELECT_NAME}
        role='combobox'
        className={clsx(
          'rounded bg-transparent placeholder:text-[14px] px-[16px] text-[14px] placeholder:text-neutral-30 dark:placeholder:text-neutral-90 h-[40px] font-poppins w-full border-none outline-none',
          disabled ? 'text-neutral-99' : 'text-neutral-30 dark:text-neutral-90',
          labelValue && (direction === 'ltr' ? 'pr-[48px]' : 'pl-[48px]'),
        )}
        inputMode={inputMode}
        autoComplete={'new-password'}
        maxLength={maxLength}
        max={max ? max : undefined}
        min={min ? min : undefined}
        minLength={minLength ? minLength : undefined}
        placeholder={isFocused ? placeholder : ''}
        disabled={disabled ? disabled : false}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChangeHandler(e)}
        onFocus={(e: React.FocusEvent<HTMLInputElement, Element>) => onFocusHandler(e)}
        onBlur={(e: React.FocusEvent<HTMLInputElement>) => onBlurHandler(e)}
        onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => onKeyDownHandler(e)}
        onKeyUp={(e: React.KeyboardEvent<HTMLInputElement>) => onKeyUpHandler(e)}
      />
      <div
        className={clsx({
          'absolute w-full max-h-[250px] bg-[#fff] dark:bg-primary-0 overflow-y-auto z-[10000] shadow-card rounded-[3px] animate-[moveheight_0.1s]':
            openPane,
          'absolute w-full': !openPane,
        })}
      >
        <ul
          className={clsx({
            'h-0 overflow-hidden': !openPane,
            'h-auto overflow-visible': openPane,
          })}
        >
          {list && list.length > 0 ? (
            list.map((item: T, index: number) => (
              <li
                ref={index === highlightedIndex ? highlightedItemRef : null}
                className={clsx('font-poppins px-[16px] py-[10px] hover:cursor-pointer', {
                  'bg-primary-95 dark:bg-primary-20':
                    isSelectedItem && item[valueKey] === selectedItemKey,
                  'bg-primary-95 text-white dark:bg-primary-20': index === highlightedIndex,
                })}
                key={index}
                onClick={(e) => {
                  e.stopPropagation()
                  SelectItemHandler(item)
                }}
              >
                <p className='text-neutral-40 dark:text-neutral-80'>{getLabel(item)}</p>
              </li>
            ))
          ) : (
            <></>
          )}
        </ul>
      </div>
      {labelValue && !disabled && !readOnly ? (
        <ImageViewer
          name={errorMessage ? 'errorCircle' : 'clearValue'}
          className={clsx(
            'absolute cursor-pointer top-[8px]',
            direction === 'ltr' ? 'right-[46px]' : 'left-[46px]',
          )}
          onClick={(event: React.MouseEvent<HTMLImageElement, MouseEvent>) => {
            event.stopPropagation()
            setActive(false)
            setLabelValue('')
            setIsFocused(false)
            if (onChange) {
              onChange?.(null as T[keyof T], null)
            }
          }}
        />
      ) : null}
      <ImageViewer
        name={
          disabled
            ? 'arrowDownDisable'
            : errorMessage && errorMessage.length > 0
              ? 'arrowDownFail'
              : 'arrowDown'
        }
        className={clsx(
          'absolute w-6 h-6 top-[7px] ml-1 cursor-pointer transition-transform duration-200',
          {
            'left-[12px] rotate-180': !openPane && direction === 'rtl',
            'left-[12px] ': openPane && direction === 'rtl',
            'right-[12px] rotate-180': openPane && direction === 'ltr',
            'right-[12px]': !openPane && direction === 'ltr',
          },
        )}
        onClick={() => {
          if (!disabled) {
            setOpenPane(true)
          }
        }}
      />
      {errorMessage && errorMessage.length > 0 && (
        <p
          className={clsx(
            'text-[12px] font-poppins absolute px-[16px]',
            disabled ? 'text-neutral-99 dark:text-neutral-70' : 'text-error-40 dark:text-error-80',
          )}
        >
          {errorMessage}
        </p>
      )}
    </div>
  )
}

export default Select
