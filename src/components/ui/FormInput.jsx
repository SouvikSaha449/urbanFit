import { useId } from 'react'

/**
 * FormInput — Standardized Luxury Form Input Primitive
 *
 * Uses React 18+ useId() for deterministic, collision-free accessibility
 * bindings between label, input, and error descriptions.
 *
 * @param {string} label
 * @param {string} [name]
 * @param {string} [type='text']
 * @param {string|number} value
 * @param {Function} onChange
 * @param {string} [placeholder]
 * @param {string} [error]
 * @param {string} [helperText]
 * @param {string} [prefixIcon] - FontAwesome icon string (e.g. 'fa-magnifying-glass')
 * @param {string} [suffixIcon]
 * @param {boolean} [required=false]
 */
export default function FormInput({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  error,
  helperText,
  prefixIcon,
  suffixIcon,
  required = false,
  className = '',
  inputClassName = '',
  ...props
}) {
  const generatedId = useId()
  const inputId = name || generatedId
  const errorId = `${inputId}-error`
  const helpId = `${inputId}-help`

  return (
    <div className={`space-y-1.5 text-left ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a807a]"
        >
          {label} {required && <span className="text-[#a65f42]">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {prefixIcon && (
          <div className="pointer-events-none absolute left-3.5 text-[#8a807a]">
            <i className={`fa-solid ${prefixIcon} text-xs`} />
          </div>
        )}

        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : helperText ? helpId : undefined}
          className={`w-full rounded-[14px] border bg-white px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#1c1713] transition placeholder:text-[#8a807a]/60 focus:border-[#1c1713] focus:outline-none focus:ring-1 focus:ring-[#1c1713] ${
            prefixIcon ? 'pl-9' : ''
          } ${suffixIcon ? 'pr-9' : ''} ${
            error
              ? 'border-[#a65f42] bg-[#fdf2f0]/30 focus:border-[#a65f42] focus:ring-[#a65f42]'
              : 'border-[#efe4dc]'
          } ${inputClassName}`}
          {...props}
        />

        {suffixIcon && (
          <div className="pointer-events-none absolute right-3.5 text-[#8a807a]">
            <i className={`fa-solid ${suffixIcon} text-xs`} />
          </div>
        )}
      </div>

      {error ? (
        <p id={errorId} className="flex items-center gap-1.5 text-[11px] font-semibold text-[#a65f42]">
          <i className="fa-solid fa-circle-exclamation text-[10px]" />
          {error}
        </p>
      ) : helperText ? (
        <p id={helpId} className="text-[10px] text-[#8a807a]">{helperText}</p>
      ) : null}
    </div>
  )
}
