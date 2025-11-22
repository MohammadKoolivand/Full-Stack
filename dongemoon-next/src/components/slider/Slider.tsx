export type SliderProps = {
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (value: number) => void
  ariaLabel?: string
  className?: string
  showValue?: boolean
  formatValue?: (v: number) => string
}

export default function Slider({
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  ariaLabel = 'Slider',
  className = '',
  showValue = true,
  formatValue,
}: SliderProps) {
  const hasValidNumber = typeof value === 'number' && Number.isFinite(value)
  const safeValue = hasValidNumber ? value : min // fallback
  const clamped = Math.min(Math.max(safeValue, min), max)
  const range = Math.max(max - min, 0)
  const percent = range > 0 ? ((clamped - min) / range) * 100 : 0

  const display = formatValue ? formatValue(clamped) : String(clamped)

  return (
    <div className={`w-full select-none mt-5 ${className}`}>
      <div className='relative w-full h-6'>
        <div className='absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-info-30 dark:bg-neutral-70' />
        <div
          className='absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500'
          style={{ width: `${percent}%` }}
        />

        <input
          type='range'
          aria-label={ariaLabel}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={clamped}
          min={min}
          max={max}
          step={step}
          value={clamped}
          onChange={(e) => {
            const next = Number(e.target.value)
            onChange(Number.isFinite(next) ? next : min)
          }}
          className='absolute inset-0 w-full appearance-none bg-transparent cursor-pointer'
        />

        <div
          className='absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-5 w-5 rounded-full bg-primary-30 dark:bg-neutral-50 shadow ring-2 ring-indigo-500 transition-transform'
          style={{ left: `${percent}%` }}
        />

        {showValue && (
          <div className='absolute -top-7 -translate-x-1/2 left-0' style={{ left: `${percent}%` }}>
            <div className='px-2 py-0.5 text-xs rounded-md bg-info-100 text-white dark:bg-gray-100 dark:text-gray-900 shadow'>
              {display}
            </div>
          </div>
        )}
      </div>

      <style>{`
        input[type=range] { outline: none; }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          height: 20px; width: 20px; border-radius: 9999px; background: transparent; border: none;
        }
        input[type=range]::-moz-range-thumb {
          height: 20px; width: 20px; border-radius: 9999px; background: transparent; border: none;
        }
        input[type=range]::-ms-thumb { height: 20px; width: 20px; border-radius: 9999px; background: transparent; border: none; }
        input[type=range]::-webkit-slider-runnable-track { background: transparent; }
        input[type=range]::-moz-range-track { background: transparent; }
        input[type=range]::-ms-track { background: transparent; border-color: transparent; color: transparent; }
      `}</style>
    </div>
  )
}
