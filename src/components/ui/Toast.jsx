import { useToast } from '../../contexts/ToastContext'

export default function ToastContainer() {
  const { toasts, removeToast } = useToast()

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-5 right-5 z-[2000] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none sm:w-auto">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success'
        const isError = toast.type === 'error'

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center justify-between gap-3 rounded-[18px] border border-[#efe4dc] bg-[#1c1713] px-4 py-3.5 text-white shadow-[0_12px_32px_rgba(28,23,19,0.3)] animate-in fade-in slide-in-from-bottom-4 duration-300"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs ${
                  isSuccess ? 'bg-[#b0875a] text-white' : isError ? 'bg-[#a65f42] text-white' : 'bg-[#3d322b] text-white'
                }`}
              >
                <i
                  className={`fa-solid ${
                    isSuccess ? 'fa-check' : isError ? 'fa-exclamation' : 'fa-bell'
                  }`}
                />
              </span>
              <p className="text-xs font-semibold tracking-[0.04em] text-[#f5f0ea] truncate">
                {toast.message}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {toast.action && (
                <button
                  type="button"
                  onClick={(e) => {
                    if (toast.action.onClick) {
                      toast.action.onClick(e)
                    } else if (toast.action.href) {
                      window.location.href = toast.action.href
                    }
                    removeToast(toast.id)
                  }}
                  className="rounded-full bg-[#b0875a] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#c79f73] cursor-pointer"
                >
                  {toast.action.label}
                </button>
              )}
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="text-[#8a807a] hover:text-white p-1 cursor-pointer"
                aria-label="Dismiss notification"
              >
                <i className="fa-solid fa-xmark text-xs" />
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
