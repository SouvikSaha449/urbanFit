import { useCallback } from 'react'
import { toast } from '@/utils/toast'

export function useShare() {
  const share = useCallback(async ({ title, text, url }) => {
    const shareData = {
      title: title || 'UrbanFit',
      text: text || 'Discover elevated essentials on UrbanFit.',
      url: url || window.location.href,
    }

    if (typeof navigator !== 'undefined' && navigator.share && navigator.canShare?.(shareData)) {
      try {
        await navigator.share(shareData)
        return true
      } catch (err) {
        if (err.name === 'AbortError') return false
      }
    }

    try {
      await navigator.clipboard.writeText(shareData.url)
      toast.success('Link copied to clipboard!')
      return true
    } catch {
      toast.error('Failed to copy link.')
      return false
    }
  }, [])

  return { share }
}
