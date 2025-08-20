import React, { useState } from 'react'

interface InputFieldProps {
  label?: string
  type?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  helperText?: string
  error?: string
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  type = 'text',
  value,
  onChange,
  helperText,
  error,
}) => {
  const [showPassword, setShowPassword] = useState(false)

  const inputType = type === 'password' && showPassword ? 'text' : type

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="font-medium" htmlFor={label}>
          {label}
        </label>
      )}
      <div className="flex items-center gap-2">
        <input
          id={label}
          aria-label={label}
          type={inputType}
          value={value}
          onChange={onChange}
          className="border p-2 rounded"
        />
        {type === 'password' && (
          <button
            type="button"
            aria-label="Toggle password visibility"
            onClick={() => setShowPassword((prev) => !prev)}
            className="text-sm text-blue-500"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      {helperText && <p className="text-gray-500 text-sm">{helperText}</p>}
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  )
}
