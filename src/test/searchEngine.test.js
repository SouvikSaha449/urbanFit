import { describe, it, expect } from 'vitest'
import { scoreProduct, searchProducts } from '@/utils/searchEngine'

const MOCK_PRODUCTS = [
  {
    id: '1',
    title: 'Milano Relaxed Linen Overshirt',
    category: 'mens-shirts',
    group: 'men',
    colors: ['Sand', 'Olive', 'Navy'],
    features: ['100% Normandy Linen', 'Chest patch pockets'],
    description: 'Pure Normandy linen overshirt woven with subtle slub texture.',
    rating: 4.9,
    reviews: 142
  },
  {
    id: '2',
    title: 'Studio Mercerized Crew Tee',
    category: 'tops',
    group: 'men',
    colors: ['White', 'Black'],
    features: ['Anti-twist rib neckline', 'Mercerized finish'],
    description: 'Silky mercerized Pima cotton tee with a taped neckline.',
    rating: 4.8,
    reviews: 98
  },
  {
    id: '3',
    title: 'Verona Suede Penny Loafer',
    category: 'mens-shoes',
    group: 'men',
    colors: ['Snuff', 'Espresso'],
    features: ['Italian calf suede', 'Blake stitch'],
    description: 'Supple split calf suede penny loafer unlined for maximum comfort.',
    rating: 4.7,
    reviews: 64
  },
  {
    id: '4',
    title: 'Verona Oversized Linen Boyfriend Shirt',
    category: 'tops',
    group: 'women',
    colors: ['Stripe', 'White'],
    features: ['French linen', 'Mother-of-pearl buttons'],
    description: 'Breezy oversized linen shirt for warm summer days.',
    rating: 4.8,
    reviews: 110
  },
  {
    id: '5',
    title: 'City Core Heavyweight Hoodie',
    category: 'tops',
    group: 'men',
    colors: ['Black', 'Grey', 'Forest'],
    features: ['450 GSM fleece', 'Double-lined hood'],
    description: 'Heavyweight loopback French terry hoodie.',
    rating: 4.9,
    reviews: 215
  },
  {
    id: '6',
    title: 'Parisian Double-Breasted Wool Trench',
    category: 'womens-dresses',
    group: 'women',
    colors: ['Camel', 'Black', 'Sand'],
    features: ['Heavyweight Wool Gabardine', 'Fully lined'],
    description: 'Timeless tailored trench in heavy wool.',
    rating: 4.9,
    reviews: 92
  },
  {
    id: '7',
    title: 'Palermo Tiered Cotton Voile Maxi',
    category: 'womens-dresses',
    group: 'women',
    colors: ['Ivory', 'Rose', 'Sand'],
    features: ['100% Organic Cotton Voile', 'Lined bodice'],
    description: 'Airy tiered maxi dress.',
    rating: 4.9,
    reviews: 122
  }
]

describe('searchEngine', () => {
  it('does not match "neckline", "unlined", "Fully lined", or "Lined bodice" when searching "line"', () => {
    const results = searchProducts(MOCK_PRODUCTS, 'line')
    const titles = results.map((p) => p.title)

    expect(titles).toContain('Milano Relaxed Linen Overshirt')
    expect(titles).toContain('Verona Oversized Linen Boyfriend Shirt')

    expect(titles).not.toContain('Studio Mercerized Crew Tee')
    expect(titles).not.toContain('Verona Suede Penny Loafer')
    expect(titles).not.toContain('Parisian Double-Breasted Wool Trench')
    expect(titles).not.toContain('Palermo Tiered Cotton Voile Maxi')
    expect(results.length).toBe(2)
  })

  it('ranks title matches above feature/description matches', () => {
    const results = searchProducts(MOCK_PRODUCTS, 'hoodie')
    expect(results[0].title).toBe('City Core Heavyweight Hoodie')
  })

  it('handles multi-token queries correctly', () => {
    const results = searchProducts(MOCK_PRODUCTS, 'men linen')
    expect(results.length).toBe(1)
    expect(results[0].title).toBe('Milano Relaxed Linen Overshirt')
  })

  it('matches colorways accurately', () => {
    const results = searchProducts(MOCK_PRODUCTS, 'olive')
    expect(results.length).toBe(1)
    expect(results[0].title).toBe('Milano Relaxed Linen Overshirt')
  })

  it('supports single-character prefix searches like "h"', () => {
    const results = searchProducts(MOCK_PRODUCTS, 'h')
    const titles = results.map((p) => p.title)
    expect(titles).toContain('City Core Heavyweight Hoodie')
    expect(titles).not.toContain('Milano Relaxed Linen Overshirt')
  })

  it('returns empty array for blank queries', () => {
    expect(searchProducts(MOCK_PRODUCTS, '')).toEqual([])
    expect(searchProducts(MOCK_PRODUCTS, '   ')).toEqual([])
  })
})
