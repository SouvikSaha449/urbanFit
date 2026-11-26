import '@testing-library/jest-dom'
import React from 'react'
import { vi } from 'vitest'

for (const key of [
  'NEXT_PUBLIC_FIREBASE_API_KEY',
  'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
  'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
  'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET',
  'NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
  'NEXT_PUBLIC_FIREBASE_APP_ID',
]) {
  if (!process.env[key] && import.meta.env[key]) {
    process.env[key] = import.meta.env[key]
  }
}

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}))

vi.mock('next/image', () => ({
  default: ({ src, alt, fill: _fill, priority: _priority, unoptimized: _unoptimized, ...props }) => {
    const resolvedSrc = typeof src === 'string' ? src : src?.src || ''
    return React.createElement('img', { src: resolvedSrc, alt: alt || '', ...props })
  },
}))

vi.mock('next/image', () => ({
  default: ({ src, alt, fill: _fill, priority: _priority, unoptimized: _unoptimized, ...props }) => {
    const resolvedSrc = typeof src === 'string' ? src : src?.src || ''
    return React.createElement('img', { src: resolvedSrc, alt: alt || '', ...props })
  },
}))

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

window.scrollTo = vi.fn()
