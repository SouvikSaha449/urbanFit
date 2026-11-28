function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function scoreProduct(product, rawQuery) {
  if (!product) return 0
  const query = rawQuery?.trim().toLowerCase()
  if (!query || query.length < 1) return 0

  const tokens = query.split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return 0

  const title = (product.title || '').toLowerCase()
  const category = (product.category || '').replaceAll('-', ' ').toLowerCase()
  const group = (product.group || '').toLowerCase()
  const colors = (product.colors || []).map((c) => c.toLowerCase())
  const features = (product.features || []).map((f) => f.toLowerCase())
  const description = (product.description || '').toLowerCase()

  let score = 0

  if (title === query) score += 1000
  else if (title.startsWith(query)) score += 600
  else if (new RegExp(`\\b${escapeRegExp(query)}`, 'i').test(title)) score += 400

  if (category === query) score += 350
  else if (new RegExp(`\\b${escapeRegExp(query)}`, 'i').test(category)) score += 200

  for (const token of tokens) {
    const escaped = escapeRegExp(token)
    const wordBoundary = new RegExp(`\\b${escaped}`, 'i')
    const exactWordBoundary = new RegExp(`\\b${escaped}\\b`, 'i')

    let matched = false

    if (wordBoundary.test(title)) {
      score += 250
      matched = true
    } else if (token.length > 1 && title.includes(token)) {
      score += 70
      matched = true
    }

    if (wordBoundary.test(category)) {
      score += 150
      matched = true
    }

    if (token.length > 1 && (group === token || wordBoundary.test(group))) {
      score += 90
      matched = true
    }

    if (colors.some((c) => wordBoundary.test(c))) {
      score += 120
      matched = true
    }

    if (matched) {
      if (features.some((f) => wordBoundary.test(f))) score += 30
      if (wordBoundary.test(description)) score += 20
    } else if (token.length >= 5) {
      if (features.some((f) => exactWordBoundary.test(f))) {
        score += 60
        matched = true
      }
    }

    if (!matched) {
      return 0
    }
  }

  return score
}

export function searchProducts(products, query) {
  if (!Array.isArray(products) || !query || query.trim().length < 1) {
    return []
  }

  const scored = []
  for (const product of products) {
    const score = scoreProduct(product, query)
    if (score > 0) {
      scored.push({ product, score })
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    if ((b.product.rating ?? 0) !== (a.product.rating ?? 0)) {
      return (b.product.rating ?? 0) - (a.product.rating ?? 0)
    }
    return (b.product.reviews ?? 0) - (a.product.reviews ?? 0)
  })

  return scored.map((item) => item.product)
}
