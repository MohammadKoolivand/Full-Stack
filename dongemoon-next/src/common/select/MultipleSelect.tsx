/* eslint-disable @typescript-eslint/no-explicit-any */
import clsx from 'clsx'
import { ChangeEvent, useEffect, useRef, useState } from 'react'
import { useOutsideClick, useDirection } from '../hooks'
import ImageViewer from '../imageRender/ImageViewer'
import { MiscTypography } from '../text'
import { clsxMerge } from '../utils'

interface SelectProps<T> {
  focused?: boolean
  placeholder?: string
  errorMessage?: string
  defaultValue?: any[]
  disabled?: boolean
  type?: 'number' | 'textOnly' | 'nationalcode' | 'mobile' | 'price' | 'en' | 'password' | 'date'
  title?: string
  onChange?: (value: T[keyof T][]) => void
  required?: boolean
  queries?: { text: string; field: any }[]
  options?: T[]
  defaultMode?: 'first' | 'clear'
  clearFlag?: boolean
  onBlur?: (value: any) => void
  onFocus?: (value: any) => void
  getItem?: (value: any) => void
  state?: any
}

export interface MultipleSelectProps<T> extends SelectProps<T> {
  api?: string
  label?: string
  defaultMode?: 'first' | 'clear'
  clearFlag?: boolean
  maxLength?: number
  minLength?: number
  required?: boolean
  valueKey: keyof T
  labelKey: keyof T | (keyof T)[]
  options?: any
  disabled?: boolean
  className?: string
  placeholder?: string
  errorMessage?: string
}

const MultipleSelect = <T extends Record<string, any>>({
  label,
  api,
  className,
  disabled,
  clearFlag,
  valueKey,
  labelKey,
  options,
  required,
  placeholder,
  queries,
  onChange,
  onFocus,
  onBlur,
  defaultValue,
  errorMessage,
}: MultipleSelectProps<T>) => {
  const { direction } = useDirection()
  const [openPane, setOpenPane] = useState<boolean>(false)
  const [labelValue, setLabelValue] = useState<any[]>([])
  const [value, setValue] = useState<any[]>([])
  const [innerValue, setInnerValue] = useState<string>('')
  const [searchValue, setSearchValue] = useState<string>('')
  const [list, setList] = useState<any[]>([])
  const [active, setActive] = useState<boolean>(false)
  const selectRef = useRef(null)
  const FIELDSET_ID = `misc-multi-select-fieldset-${Math.floor(Math.random() * 10000 + 1)}`
  const [isFocused, setIsFocused] = useState<boolean>(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useOutsideClick(selectRef, () => {
    setOpenPane(false)
    setActive(false)
    if (value.length === 0) {
      setIsFocused(false)
    }
  })

  useEffect(() => {
    if (value !== undefined && value !== null && value.length > 0) {
      setIsFocused(true)
    }
  }, [value])

  useEffect(() => {
    setValue([])
    setLabelValue([])
  }, [clearFlag])

  useEffect(() => {
    createList()
  }, [api, searchValue, JSON.stringify(queries), JSON.stringify(options)])

  const getLabel = (item: any) => {
    let customLabel = ''

    if (typeof labelKey === 'object') {
      labelKey?.forEach((element: any) => {
        customLabel = customLabel + ' ' + item[element]
      })
    } else {
      customLabel = item[labelKey]
    }
    return customLabel
  }

  async function createList() {
    let tempList: any = []

    if (api) {
      let url = api + '?SearchQuery=' + searchValue
      if (queries && queries.length > 0) {
        queries.forEach((item) => {
          url = url + `&${item.text}=${item.field === null ? '' : item.field}`
        })
      }
    } else {
      if (options) {
        tempList = options
      }
    }
    if (defaultValue) {
      const tempdefValue: any = []
      const tempdefLabelValue: any = []

      await tempList.forEach((item: any) => {
        defaultValue.forEach((defaultItem: any) => {
          if (item[valueKey] === defaultItem) {
            tempdefValue.push(item[valueKey])
            tempdefLabelValue.push(item)
          }
        })
      })

      setValue([...tempdefValue])
      setLabelValue([...tempdefLabelValue])
    }

    setList([...tempList])
  }

  useEffect(() => {
    if (onChange) {
      onChange(value)
    }
  }, [value])

  useEffect(() => {
    setSearchValue('')
  }, [openPane])

  const isExist = (item: any) => {
    const tempValue = value
    const filteredValue = tempValue?.filter((element: any) => {
      return element !== item[valueKey]
    })
    if (filteredValue?.length !== tempValue?.length) {
      return true
    } else {
      return false
    }
  }

  const myRemoveItem = (lbl: any) => {
    // remove value
    const tempValue = value
    const filteredValue = tempValue?.filter((element: any) => {
      return element !== lbl[valueKey]
    })
    setValue([...filteredValue])

    // remove label
    const tempLabelValue = labelValue
    const filteredLabelValues = tempLabelValue?.filter((element: any) => {
      return getLabel(element) !== getLabel(lbl)
    })
    setLabelValue([...filteredLabelValues])
  }

  const removeItem = (item: any) => {
    // add value
    const tempValue = value
    const filteredValue = tempValue?.filter((element: any) => {
      return element !== item[valueKey]
    })
    setValue([...filteredValue])

    // add label
    const tempLabelValue = labelValue
    const filteredLabelValues = tempLabelValue?.filter((element: any) => {
      return getLabel(element) !== getLabel(item)
    })
    setLabelValue([...filteredLabelValues])
  }

  const addItem = (item: any) => {
    setLabelValue([...labelValue, item])
    setValue([...value, item[valueKey]])
  }

  const itemClicked = (item: any) => {
    if (!isExist(item)) {
      addItem(item)
    } else {
      removeItem(item)
    }
    // setOpenPane(false)
  }

  const filterSpecialCharacters = (e: ChangeEvent<HTMLInputElement>) => {
    const invalidChars = /[@!#$%<>{}]/g
    let value: string = typeof e === 'string' ? e : e.target.value
    value = value.replace(invalidChars, '')

    setInnerValue(value)
  }

  const borderClass = clsx({
    'border border-neutral-99 dark:border-neutral-70': disabled,
    'border-2 border-error-40 dark:border-error-80':
      errorMessage && errorMessage.length > 0 && !disabled,
    'border-2 border-primary-40 dark:border-primary-80': active && !errorMessage && !disabled,
    'border border-neutral-30 dark:border-neutral-90': !active && !errorMessage && !disabled,
  })

  return (
    <div ref={selectRef} className={clsx('relative w-full border-none', className)}>
      <fieldset
        className={clsx(
          'px-[8px] h-[48px] rounded absolute bottom-0 right-0 left-0 m-0 pointer-events-none min-w-[0%] text-right',
          borderClass,
        )}
        id={FIELDSET_ID}
      >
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

      <div
        className={clsxMerge(
          `flex px-[12px] items-center overflow-hidden flex-wrap max-h-[40px] overflow-y-scroll w-[webkit-fill-available] flex-row
          }`,
          labelValue && (direction === 'ltr' ? 'pr-[48px]' : 'pl-[48px]'),
        )}
      >
        {labelValue?.map((item: any, index: any) => (
          <div
            className='flex items-center rounded-[4px] bg-neutral-99 px-[5px] py-[3px] mx-1'
            key={index}
          >
            <MiscTypography className='w-max mx-[5px] text-[12px] font-[400] my-0'>
              {getLabel(item)}
            </MiscTypography>

            <ImageViewer
              name={'closeSquare'}
              className={`absolute top-[7px] cursor-pointer ${
                direction === 'ltr' ? 'right-[45px]' : 'left-[45px]'
              }`}
              onClick={() => {
                setActive(true)
                myRemoveItem(item)
              }}
            />
          </div>
        ))}

        <input
          // data-testid={testId || 'select'}
          // aria-label={ariaLabel || label}
          // aria-disabled={disabled}
          // aria-pressed={ariaPressed}
          // readOnly={readOnly}
          // id={SELECT_ID}
          ref={inputRef}
          // title={labelValue ? labelValue.toString() : ''}
          // name={SELECT_NAME}
          role='combobox'
          className={clsx(
            'rounded bg-transparent placeholder:text-[14px] flex-1 text-[14px] placeholder:text-neutral-30 dark:placeholder:text-neutral-90 h-[40px] font-poppins w-full border-none outline-none',
            disabled ? 'text-neutral-99' : 'text-neutral-30 dark:text-neutral-90',
          )}
          // inputMode={inputMode}
          autoComplete={'new-password'}
          // maxLength={maxLength}
          // max={max ? max : undefined}
          // min={min ? min : undefined}
          // minLength={minLength ? minLength : undefined}
          placeholder={isFocused ? placeholder : ''}
          disabled={disabled ? disabled : false}
          // onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChangeHandler(e)}
          // onFocus={(e: React.FocusEvent<HTMLInputElement, Element>) => onFocusHandler(e)}
          // onBlur={(e: React.FocusEvent<HTMLInputElement>) => onBlurHandler(e)}
          // onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => onKeyDownHandler(e)}
          onChange={(e) => filterSpecialCharacters(e)}
          onBlur={(e) => {
            setInnerValue('')
            if (onBlur) {
              onBlur(e.target.value)
            }
          }}
          onFocus={(e) => {
            setIsFocused(true)
            setOpenPane(true)
            setActive(true)
            if (onFocus) {
              onFocus(e.target.value)
            }
          }}
        />
        <ImageViewer
          name={'arrowDown'}
          className={clsx(
            'absolute w-6 h-6 top-[7px] ml-1 cursor-pointer transition-transform duration-200',
            {
              'left-[12px]': !openPane && direction === 'rtl',
              'left-[12px] rotate-180 ': openPane && direction === 'rtl',
              'right-[12px]': openPane && direction === 'ltr',
              'right-[12px] rotate-180': !openPane && direction === 'ltr',
            },
          )}
          onClick={() => setOpenPane(true)}
        />
      </div>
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
            list.map((item: any, index: any) => (
              <li
                key={index}
                className={clsx('font-poppins px-[16px] py-[10px] hover:cursor-pointer', {
                  'bg-primary-95 text-white dark:bg-primary-20': isExist(item),
                })}
                onClick={() => {
                  itemClicked(item)
                }}
              >
                <MiscTypography className='text-primary-40'>{getLabel(item)}</MiscTypography>
              </li>
            ))
          ) : (
            <MiscTypography variant='body' color='primary'>
              'translate.select.nodata'
            </MiscTypography>
          )}
        </ul>
      </div>
      {errorMessage && errorMessage.length > 0 && (
        <MiscTypography className='absolute pl-[16px]' variant='subtitle' color='error'>
          {errorMessage}
        </MiscTypography>
      )}
    </div>
  )
}
export default MultipleSelect
