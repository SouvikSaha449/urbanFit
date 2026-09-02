import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ImageWithFallback from '../components/ui/ImageWithFallback'

describe('<ImageWithFallback /> Progressive Image Primitive', () => {
  it('renders image element with src and alt', () => {
    render(
      <ImageWithFallback
        src="https://example.com/dress.jpg"
        alt="Sculpt Silk Dress"
      />
    )

    const img = screen.getByRole('img', { name: /sculpt silk dress/i })
    expect(img).toBeInTheDocument()
  })

  it('switches to fallback image on error event', () => {
    render(
      <ImageWithFallback
        src="https://example.com/broken.jpg"
        alt="Broken Image"
        fallbackSrc="https://example.com/fallback.jpg"
      />
    )

    const img = screen.getByRole('img', { name: /broken image/i })
    fireEvent.error(img)

    expect(img).toHaveAttribute('src', 'https://example.com/fallback.jpg')
  })
})
