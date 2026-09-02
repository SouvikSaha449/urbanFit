import { useState } from 'react'

/**
 * AuthInput — Reusable Form Input with label, error display & password eye toggle
 */
export default function AuthInput({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  autoComplete,
  inputMode,
  extraHeader,
}) {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const computedType = isPassword ? (showPassword ? 'text' : 'password') : type

  return (
    <div className="text-left">
      <div className="flex items-center justify-between mb-1">
        {label && (
          <label className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#4d4541]">
            {label}
          </label>
        )}
        {extraHeader}
      </div>

      <div className="relative">
        <input
          type={computedType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          inputMode={inputMode}
          className={`w-full rounded-[12px] border bg-white ${
            isPassword ? 'pl-3.5 pr-10' : 'px-3.5'
          } py-2.5 text-xs font-medium text-[#1c1713] outline-none transition focus:border-[#b0875a] ${
            error ? 'border-[#b56c51]' : 'border-[#d9cdc4]'
          }`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8a807a] hover:text-[#1c1713] cursor-pointer"
          >
            <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} />
          </button>
        )}
      </div>

      {error && (
        <p className="mt-1 text-[11px] font-semibold text-[#b56c51]">{error}</p>
      )}
    </div>
  )
}
