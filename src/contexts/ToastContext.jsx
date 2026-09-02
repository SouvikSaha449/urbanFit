import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { toast } from '../utils/toast'

const ToastContext = createContext(null)
const MAX_VISIBLE_TOASTS = 3

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const addToast = useCallback(
    ({ message, type = 'success', duration = 3200, action = null }) => {
      const id = Date.now() + Math.random()

      setToasts((prev) => {
        const next = [...prev, { id, message, type, action }]
        // Clamp to maximum active toasts
        return next.slice(-MAX_VISIBLE_TOASTS)
      })

      setTimeout(() => {
        removeToast(id)
      }, duration)
    },
    [removeToast]
  )

  // Listen to imperative toast.success(), toast.error(), etc.
  useEffect(() => {
    return toast.subscribe((toastItem) => {
      addToast(toastItem)
    })
  }, [addToast])

  return (
    <ToastContext.Provider value={{ addToast, removeToast, toasts }}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}
