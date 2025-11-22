/* eslint-disable @typescript-eslint/no-explicit-any */
import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import gregorian from 'react-date-object/calendars/gregorian'
import persian from 'react-date-object/calendars/persian'
import persian_en from 'react-date-object/locales/persian_en'
import DatePicker, { DateObject } from 'react-multi-date-picker'
import TimePicker from 'react-multi-date-picker/plugins/time_picker'
import { ImageRender } from '../imageRender'
import ImageViewer from '../imageRender/ImageViewer'

export interface StyledDatePickerProps {
  margin?: string
  focused?: boolean
  textAlign?: 'right' | 'left' | 'center' | 'start' | 'end'
  errorMessage?: string
  color?: 'primary' | 'secondary' | 'white' | string
  fontSize?: string
  outPutType?:
    | 'ISO'
    | 'date'
    | 'localeDate'
    | 'localeTime'
    | 'timeString'
    | 'dateString'
    | 'UTC'
    | 'persianDate'
    | 'gregorianDate'
    | 'localeString'
    | 'dateObj'
  timePicker?: boolean
  range?: boolean
  multiple?: boolean
  required?: boolean
  label?: string
  onChange?: (value: any) => void
  onFocus?: () => void
  onBlur?: () => void
  value?: any
  setValue?: any
  iconName?: any
  placeholder?: any
  showSeconds?: boolean
  disabled?: boolean
  className?: string
  name?: string
  clearable?: boolean
  dispalyType?:
    | 'ISO'
    | 'date'
    | 'localeDate'
    | 'localeTime'
    | 'timeString'
    | 'dateString'
    | 'UTC'
    | 'persianDate'
    | 'gregorianDate'
    | 'localeString'
    | 'dateObj'
  editable?: boolean
  disableDayPicker?: boolean
  minDate?: Date | DateObject | string | number
  maxDate?: Date | DateObject | string | number
  colorTheme?: 'primary' | 'secondary'
  hasIcon?: boolean
}

export default function StyledDatePicker({
  value,
  label,
  outPutType,
  onChange,
  onFocus,
  onBlur,
  required,
  maxDate,
  minDate,
  timePicker,
  placeholder,
  dispalyType,
  errorMessage,
  multiple = false,
  range = false,
  name,
  disabled,
  className,
  clearable = true,
  editable = true,
  showSeconds = false,
  disableDayPicker = false,
  hasIcon = false,
}: Readonly<StyledDatePickerProps>) {
  // const weekDays = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج']
  // const EnweekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
  // const CssBaseName = 'misc-date-picker'
  const datepickerRef = useRef<any>(null)
  const [innerValue, setInnerValue] = useState(value)
  const [active, setActive] = useState<boolean>(false)
  const [isFocused, setIsFocused] = useState<boolean>(false)
  const DATEPICKER_NAME = name ?? `misc-datepicker-${Math.floor(Math.random() * 10000 + 1)}`
  const DATEPICKER_ID = `misc-datepicker-${Math.floor(Math.random() * 10000 + 1)}`
  const FIELDSET_ID = `misc-datepicker-fieldset-${Math.floor(Math.random() * 10000 + 1)}`

  const borderClass = clsx({
    'border border-neutral-99 dark:border-neutral-70': disabled,
    'border-2 border-error-40 dark:border-error-80':
      errorMessage && errorMessage.length > 0 && !disabled,
    'border-2 border-primary-40 dark:border-primary-80': active && !errorMessage && !disabled,
    'border border-neutral-30 dark:border-neutral-90': !active && !errorMessage && !disabled,
  })

  useEffect(() => {
    if (value !== undefined) {
      setInnerValue(value)
    }
  }, [value])

  const getFormattedDate = (e: any, type: any) => {
    try {
      switch (type) {
        case 'ISO':
          return disableDayPicker
            ? e?.toDate().toISOString()
            : timePicker
              ? e?.toDate().toISOString()
              : e?.toDate().toLocaleDateString()
        case 'UTC':
          return e?.toDate().toUTCString()
        case 'date':
          return e?.toDate()
        case 'dateObj':
          return e
        case 'dateString':
          return e?.toDate().toDateString()
        case 'localeString':
          return e?.toDate().toLocaleString()
        case 'localeDate':
          return e?.toDate().toLocaleDateString()
        case 'localeTime':
          return e?.toDate().toLocaleTimeString()
        case 'timeString':
          return e?.toDate().toTimeString()
        case 'persianDate':
          return e.convert(persian, persian_en).format()
        case 'gregorianDate':
          return e.convert(gregorian, persian_en).format()
        default:
          return null
      }
    } catch {
      alert('Error formatting date')
      return null
    }
  }

  useEffect(() => {
    if (isFocused && datepickerRef.current) {
      const input = datepickerRef.current?.input
      if (input) {
        input.focus()
      }
    }
  }, [isFocused])

  const handleOpen = () => {
    setIsFocused(true)
    setActive(true)
    if (onFocus) {
      onFocus()
    }
  }

  const handleClose = () => {
    setActive(false)
    if (onBlur) {
      onBlur()
    }
  }

  return (
    <div
      onClick={() => {
        if (!disabled) {
          document.getElementById(DATEPICKER_ID)?.focus()
          setIsFocused(true)
          setActive(true)
        }
      }}
      className={clsx('relative w-full border-none', className)}
    >
      <fieldset
        className={clsx(
          'px-2 h-[44px] rounded absolute bottom-0 right-0 left-0 m-0 pointer-events-none min-w-0 text-right',
          borderClass,
        )}
        id={FIELDSET_ID}
      >
        <legend
          className={clsx(
            isFocused
              ? 'text-end w-auto overflow-hidden h-[9px] text-[12px] invisible'
              : 'float-none w-auto overflow-hidden block h-[9px] text-[0.75em] invisible max-w-px transition-[max-width] duration-[50ms] ease-[cubic-bezier(0,0,0.2,1)] whitespace-nowrap',
          )}
          style={{
            // fontFamily: getFonts(),
            padding: isFocused && label ? '0 7px' : 0,
          }}
        >
          {label}
          {required && <span className='text-error-40'> *</span>}
        </legend>
      </fieldset>

      {label && (
        <div>
          <p
            onClick={handleOpen}
            className={clsx(
              ' absolute z-[1] transition-all text-ellipsis overflow-hidden whitespace-nowrap',
              // direction === 'rtl'
              //   ? isFocused
              //     ? 'text-[12px] top-[-11px] right-4 w-full'
              //     : 'text-[14px] right-4 top-[7px]'
              //   : isFocused
              //     ? 'text-[12px] top-[-9px] left-4 w-full'
              //     : 'text-[14px] left-4 top-[8px]',
            )}
          >
            {label}
            {required && <span className='text-error-40'> *</span>}
          </p>
        </div>
      )}

      <DatePicker
        ref={datepickerRef}
        id={DATEPICKER_ID}
        editable={editable}
        disabled={disabled}
        name={DATEPICKER_NAME}
        maxDate={maxDate}
        minDate={minDate}
        placeholder={placeholder}
        // weekDays={lang === 'fa' ? weekDays : EnweekDays}
        hideOnScroll
        value={innerValue}
        disableDayPicker={disableDayPicker}
        plugins={
          timePicker
            ? [
                <TimePicker
                  key={label}
                  hideSeconds={!showSeconds}
                  // className={`misc-time-picker-${direction}`}
                  format={disableDayPicker ? 'HH:mm' : 'YYYY/MM/DD HH:mm'}
                  position='top'
                />,
              ]
            : []
        }
        format={
          disableDayPicker
            ? 'HH:mm:ss'
            : timePicker
              ? `YYYY/MM/DD HH:mm${showSeconds ? ':ss' : ''}`
              : 'YYYY/MM/DD'
        }
        onChange={(e: any) => {
          setIsFocused(true)
          setInnerValue(getFormattedDate(e, dispalyType === undefined ? outPutType : dispalyType))
        }}
        onOpenPickNewDate={false}
        onOpen={handleOpen}
        onClose={handleClose}
        multiple={multiple}
        range={range}
        // calendar={lang === 'fa' ? persian : gregorian}
        // locale={lang === 'fa' ? persian_fa : gregorian_en}
        calendarPosition='bottom-right'
        containerClassName='w-full'
        inputClass='h-[40px] outline-none focus-visible:outline-none'
        containerStyle={
          {
            // fontFamily: getFonts(),
          }
        }
        style={{
          display: 'flex',
          padding: '2px 16px',
          // fontSize: fonts['body'],
          border: 'none',
          width: '100%',
          transition: 'all linear .1s',
        }}
      />

      {hasIcon && <ImageViewer name={'closeSquare'} />}

      {innerValue && !disabled && (
        <ImageRender
          name='calendar'
          className='absolute right-[7px] top-[7px]'
          onClick={() => {
            setInnerValue(null)
            setIsFocused(false)
            setActive(false)
            onChange?.(null)
            // setValue?.(null)
          }}
        />
      )}
      {clearable && innerValue && !disabled && (
        <ImageViewer
          name={errorMessage && errorMessage.length > 0 ? 'errorCircle' : 'closeSquare'}
          // className={`${CssBaseName}-${direction}-close-icon`}
          onClick={() => {
            setInnerValue(null)
            setIsFocused(false)
            setActive(false)
            onChange?.(null)
            // setValue?.(null)
          }}
        />
      )}
      {errorMessage && errorMessage.length > 0 && <p>{errorMessage}</p>}
    </div>
  )
}
