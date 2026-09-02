import { Link, useNavigate } from 'react-router-dom'

export default function PageHeaderNav({
  backTo,
  backLabel = 'Back',
  onBack,
  breadcrumbs = [],
  className = 'mb-6 sm:mb-8'
}) {
  const navigate = useNavigate()

  function handleBackClick(e) {
    if (onBack) {
      e.preventDefault()
      onBack()
    } else if (backTo) {
      // Standard link navigation happens
    } else {
      e.preventDefault()
      if (window.history.length > 1) {
        navigate(-1)
      } else {
        navigate('/')
      }
    }
  }

  return (
    <div
      className={`flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between border-b border-[#efe4dc]/70 pb-3.5 sm:pb-4 ${className} w-full min-w-0`}
    >
      {/* LEFT: Hierarchical Breadcrumb Navigation */}
      {breadcrumbs.length > 0 ? (
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs text-[#8a807a] min-w-0">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1
            return (
              <div key={idx} className="flex items-center gap-1.5 min-w-0">
                {idx > 0 && <span className="text-[#d9cdc4] text-[11px]">/</span>}
                {isLast ? (
                  <span className="font-bold text-[#1c1713] truncate max-w-[200px] sm:max-w-[320px]">
                    {crumb.label}
                  </span>
                ) : crumb.href ? (
                  <Link
                    to={crumb.href}
                    className="font-medium text-[#8a807a] hover:text-[#1c1713] hover:underline transition truncate"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={crumb.onClick}
                    className="font-medium text-[#8a807a] hover:text-[#1c1713] hover:underline transition truncate cursor-pointer"
                  >
                    {crumb.label}
                  </button>
                )}
              </div>
            )
          })}
        </nav>
      ) : (
        <div />
      )}

      {/* RIGHT (Desktop) / ROW 2 (Mobile): Distinguished Back Button */}
      <div className="flex items-center shrink-0 self-start sm:self-center">
        {backTo && !onBack ? (
          <Link
            to={backTo}
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#d9cdc4] bg-white px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] text-[#1c1713] transition hover:border-[#b0875a] hover:bg-[#fffaf7] hover:text-[#b0875a] shadow-2xs shrink-0"
            aria-label={backLabel}
          >
            <i className="fa-solid fa-arrow-left text-[10px] sm:text-xs text-[#b0875a] transition group-hover:-translate-x-0.5" />
            <span>{backLabel}</span>
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleBackClick}
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#d9cdc4] bg-white px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] text-[#1c1713] transition hover:border-[#b0875a] hover:bg-[#fffaf7] hover:text-[#b0875a] shadow-2xs shrink-0 cursor-pointer"
            aria-label={backLabel}
          >
            <i className="fa-solid fa-arrow-left text-[10px] sm:text-xs text-[#b0875a] transition group-hover:-translate-x-0.5" />
            <span>{backLabel}</span>
          </button>
        )}
      </div>
    </div>
  )
}
