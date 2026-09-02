export const MAX_PRICE = 5000

export function parseFilters(params) {
  return {
    minPrice: Number(params.get('minPrice') ?? 0),
    maxPrice: Number(params.get('maxPrice') ?? MAX_PRICE),
    sizes: params.get('sizes') ? params.get('sizes').split(',').filter(Boolean) : [],
    colors: params.get('colors') ? params.get('colors').split(',').filter(Boolean) : [],
    category: params.get('cat') ?? '',
    minDiscount: Number(params.get('discount') ?? 0),
    inStockOnly: params.get('instock') === 'true',
  }
}

export function buildFilterParams(current, next) {
  const params = new URLSearchParams(current)
  if (next.minPrice > 0) params.set('minPrice', next.minPrice)
  else params.delete('minPrice')
  if (next.maxPrice < MAX_PRICE) params.set('maxPrice', next.maxPrice)
  else params.delete('maxPrice')
  if (next.sizes.length > 0) params.set('sizes', next.sizes.join(','))
  else params.delete('sizes')
  if (next.colors.length > 0) params.set('colors', next.colors.join(','))
  else params.delete('colors')
  if (next.category) params.set('cat', next.category)
  else params.delete('cat')
  if (next.minDiscount > 0) params.set('discount', next.minDiscount)
  else params.delete('discount')
  if (next.inStockOnly) params.set('instock', 'true')
  else params.delete('instock')
  return params
}

export function clearFilterParams(current) {
  const params = new URLSearchParams(current)
  params.delete('minPrice')
  params.delete('maxPrice')
  params.delete('sizes')
  params.delete('colors')
  params.delete('cat')
  params.delete('discount')
  params.delete('instock')
  params.delete('sort')
  return params
}

export function getActiveFilterCount(filters) {
  return [
    filters.maxPrice < MAX_PRICE ? 1 : 0,
    filters.minPrice > 0 ? 1 : 0,
    filters.sizes.length,
    filters.colors.length,
    filters.category ? 1 : 0,
    filters.minDiscount > 0 ? 1 : 0,
    filters.inStockOnly ? 1 : 0,
  ].reduce((a, b) => a + b, 0)
}
