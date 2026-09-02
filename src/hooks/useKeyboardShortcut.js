import { useEffect } from 'react'

/**
 * useKeyboardShortcut — Global keyboard shortcut listener
 *
 * @param {string} key - Target key ('/' | 'Escape' | 'k' | 'b')
 * @param {Function} callback - Function to execute
 * @param {{ metaKey?: boolean, ctrlKey?: boolean, altKey?: boolean, preventDefault?: boolean }} [options]
 */
export function useKeyboardShortcut(
  key,
  callback,
  { metaKey = false, ctrlKey = false, altKey = false, preventDefault = true } = {}
) {
  useEffect(() => {
    function handleKeyDown(event) {
      // Ignore shortcut when typing in input/textarea/select unless it is Escape
      const target = event.target
      const isInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable

      if (isInput && event.key !== 'Escape') return

      const matchesKey = event.key.toLowerCase() === key.toLowerCase()
      const matchesMeta = !metaKey || event.metaKey
      const matchesCtrl = !ctrlKey || event.ctrlKey
      const matchesAlt = !altKey || event.altKey

      if (matchesKey && matchesMeta && matchesCtrl && matchesAlt) {
        if (preventDefault) event.preventDefault()
        callback(event)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [key, callback, metaKey, ctrlKey, altKey, preventDefault])
}
