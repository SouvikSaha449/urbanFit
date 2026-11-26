import { useEffect, useRef, useState } from 'react'

export function useScrollReveal({
  threshold = 0.01,
  rootMargin = '0px 0px 80px 0px',
  triggerOnce = true,
} = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const checkInView = () => {
      const rect = node.getBoundingClientRect()
      if (rect.top < window.innerHeight + 80) {
        setIsVisible(true)
        return true
      }
      return false
    }

    if (checkInView() && triggerOnce) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (triggerOnce) {
            observer.unobserve(node)
          }
        } else if (!triggerOnce) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(node)

    const onScroll = () => {
      if (checkInView() && triggerOnce) {
        window.removeEventListener('scroll', onScroll, true)
        observer.disconnect()
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll, true)
    }
  }, [threshold, rootMargin, triggerOnce])

  return [ref, isVisible]
}
