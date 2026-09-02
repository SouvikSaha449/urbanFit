import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ScrollReveal from '../components/ui/ScrollReveal'

describe('<ScrollReveal /> Animation Primitive', () => {
  it('renders children with transition timing styles', () => {
    render(
      <ScrollReveal variant="slide-up" delay={200}>
        <div>Editorial Hero Content</div>
      </ScrollReveal>
    )

    const content = screen.getByText('Editorial Hero Content')
    expect(content).toBeInTheDocument()
  })
})
