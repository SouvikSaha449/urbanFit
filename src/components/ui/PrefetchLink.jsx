import { Link } from 'react-router-dom'
import { prefetchRoute } from '../../utils/prefetchRoutes'

/**
 * PrefetchLink — Smart link component that anticipates navigation
 *
 * Pre-downloads the target page JS bundle on mouse enter or focus.
 */
export default function PrefetchLink({ to, onMouseEnter, onFocus, children, ...props }) {
  const handleIntent = (e) => {
    if (typeof to === 'string') {
      prefetchRoute(to)
    }
  }

  return (
    <Link
      to={to}
      onMouseEnter={(e) => {
        handleIntent(e)
        onMouseEnter?.(e)
      }}
      onFocus={(e) => {
        handleIntent(e)
        onFocus?.(e)
      }}
      onTouchStart={(e) => {
        handleIntent(e)
      }}
      {...props}
    >
      {children}
    </Link>
  )
}
