import React, { useId, useMemo, useState } from 'react'

export type InputVariant = 'filled' | 'outlined' | 'ghost'
export type InputSize = 'sm' | 'md' | 'lg'

export interface InputFieldProps {
  label?: string
  placeholder?: string
  helperText?: string
  error?: string
  disabled?: boolean
  loading?: boolean
  variant?: InputVariant
  size?: InputSize
  type?: 'text' | 'password'
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  clearable?: boolean
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder,
  helperText,
  error,
  disabled = false,
  loading = false,
  variant = 'outlined',
  size = 'md',
  type = 'text',
  value,
  onChange,
  clearable = false,
}) => {
  const id = useId()
  const describedById = useMemo(() => `${id}-desc`, [id])
  const [internal, setInternal] = useState('')
  const [showPw, setShowPw] = useState(false)

  const val = value !== undefined ? value : internal
  const setVal = (v: string, triggerChange = true) => {
    setInternal(v)
    if (triggerChange && onChange) {
      // Create a minimal synthetic event for controlled parents
      const e = { target: { value: v } } as unknown as React.ChangeEvent<HTMLInputElement>
      onChange(e)
    }
  }

  const base = 'w-full rounded-xl transition outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed'
  const sizeCls = size === 'sm' ? 'px-3 py-2 text-sm' : size === 'lg' ? 'px-5 py-3 text-lg' : 'px-4 py-2.5'
  const variantCls =
    variant === 'outlined'
      ? `border border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-700`
      : variant === 'filled'
      ? `border border-transparent bg-gray-100 focus:ring-blue-500 dark:bg-gray-700`
      : `border border-transparent bg-transparent focus:ring-blue-500`
  const errorCls = error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''

  const inputType = type === 'password' && !showPw ? 'password' : 'text'

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          type={inputType}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={helperText || error ? describedById : undefined}
          value={val}
          onChange={(e) => {
            value === undefined ? setInternal(e.target.value) : undefined
            onChange?.(e)
          }}
          className={[base, sizeCls, variantCls, errorCls].join(' ')}
        />
        {type === 'password' && (
          <button
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-xs px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setShowPw((s) => !s)}
            aria-label={showPw ? 'Hide password' : 'Show password'}
          >
            {showPw ? '🙈' : '👁️'}
          </button>
        )}
        {clearable && val && (
          <button
            type="button"
            className="absolute right-10 top-1/2 -translate-y-1/2 text-xs px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => (value === undefined ? setVal('', false) : setVal('', true))}
            aria-label="Clear input"
          >
            ✕
          </button>
        )}
        {loading && (
          <svg className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
        )}
      </div>
      {(helperText || error) && (
        <span id={describedById} className={error ? 'text-sm text-red-600' : 'text-sm text-gray-500'}>
          {error ? error : helperText}
        </span>
      )}
    </div>
  )
}