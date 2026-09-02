import { useScrollReveal } from '../../hooks/useScrollReveal'

/**
 * ScrollReveal — Wrapper component that smoothly reveals content as it scrolls into view
 *
 * @param {'fade' | 'slide-up' | 'zoom-in'} [variant]
 * @param {number} [delay] Delay in ms
 */
export default function ScrollReveal({
  children,
  variant = 'slide-up',
  delay = 0,
  className = '',
  ...props
}) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.1 })

  const getAnimationClass = () => {
    if (!isVisible) {
      switch (variant) {
        case 'slide-up':
          return 'opacity-0 translate-y-8'
        case 'zoom-in':
          return 'opacity-0 scale-95'
        case 'fade':
        default:
          return 'opacity-0'
      }
    }

    return 'opacity-100 translate-y-0 scale-100'
  }

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: '700ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: `${delay}ms`,
      }}
      className={`transition-all ${getAnimationClass()} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
