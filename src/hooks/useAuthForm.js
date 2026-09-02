import { useState, useCallback } from 'react'

/**
 * useAuthForm — Custom Hook encapsulating form state, inline validation & submission
 */
export function useAuthForm({ initialValues, validator, onSubmit }) {
  const [form, setForm] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const setField = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev))
  }, [])

  const setFormValues = useCallback((newValues) => {
    setForm(newValues)
    setErrors({})
  }, [])

  const handleSubmit = useCallback(
    async (e) => {
      if (e?.preventDefault) e.preventDefault()
      const validationErrors = validator ? validator(form) : {}
      setErrors(validationErrors)

      if (Object.keys(validationErrors).length === 0 && onSubmit) {
        setLoading(true)
        try {
          await onSubmit(form)
        } finally {
          setLoading(false)
        }
      }
    },
    [form, validator, onSubmit]
  )

  return {
    form,
    errors,
    loading,
    setField,
    setFormValues,
    handleSubmit,
  }
}
