/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react'
import Select, { SelectProps } from './Select'

export interface AutoCompleteProps<T> extends Omit<SelectProps<T>, 'setOpenPane'> {
  queryLength?: number
  suggestionHandler?: (value: any) => void
  onSelect?: (value: any) => void
}

export default function AutoComplete<T extends Record<string, any>>({
  label,
  labelKey,
  valueKey,
  name,
  queryLength = 3,
  options,
  suggestionHandler,
  onChange,
  maxLength,
  errorMessage,
  required,
  ...otherProps
}: AutoCompleteProps<T>) {
  const [openPane, setOpenPane] = useState<boolean>(false)
  const [showEmptyList, setShowEmptyList] = useState(false)

  return (
    <Select
      onKeyUp={(e) => {
        const value = (e.target as HTMLInputElement).value
        if (typeof value === 'string' && value?.length < queryLength) {
          setShowEmptyList(true)
        } else if (!(maxLength && typeof value === 'string' && value?.length > maxLength)) {
          if (suggestionHandler) {
            suggestionHandler(value)
          }
          setShowEmptyList(false)
          setOpenPane(true)
        }

        setOpenPane(true)
      }}
      defaultValue={otherProps.defaultValue}
      disabled={otherProps.disabled}
      onChange={onChange}
      errorMessage={errorMessage}
      name={name}
      required={required}
      openPane={openPane}
      setOpenPane={setOpenPane}
      maxLength={maxLength}
      options={showEmptyList ? [] : options}
      placeholder={otherProps.placeholder}
      label={label}
      labelKey={labelKey}
      valueKey={valueKey}
      {...otherProps}
    />
  )
}
