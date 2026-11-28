'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function ImageWithFallback({
  src,
  alt = '',
  fallbackSrc,
  fit = 'cover',
  aspectRatio = 'aspect-[3/4]',
  sizes = '(max-width: 768px) 50vw, 25vw',
  className = '',
  imgClassName = '',
  ...props
}) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  const defaultPlaceholder =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='500' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23f5f1ee'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='16' font-weight='bold' fill='%23b0875a' letter-spacing='2'%3EURBAN FIT%3C/text%3E%3C/svg%3E"

  const resolvedSrc = error ? (fallbackSrc || defaultPlaceholder) : src

  return (
    <div
      className={`relative overflow-hidden bg-[#f5f1ee] ${aspectRatio} ${className}`}
    >

      {!loaded && !error && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#f5f1ee] via-[#efe4dc]/60 to-[#f5f1ee]" />
      )}

      <Image
        src={resolvedSrc}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized={error || (typeof resolvedSrc === 'string' && resolvedSrc.startsWith('data:'))}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setError(true)
          setLoaded(true)
        }}
        className={`object-${fit} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
        {...props}
      />
    </div>
  )
}
