// Comprehensive color dictionary for apparel & footwear color swatches
export const COLOR_PALETTE = {
  black: { hex: '#191817', label: 'Black' },
  white: { hex: '#ffffff', label: 'White', border: true },
  stone: { hex: '#c5beb4', label: 'Stone' },
  ash: { hex: '#9d9b97', label: 'Ash' },
  khaki: { hex: '#bba788', label: 'Khaki' },
  sand: { hex: '#dfd1be', label: 'Sand' },
  charcoal: { hex: '#34383c', label: 'Charcoal' },
  ivory: { hex: '#fcfaf2', label: 'Ivory', border: true },
  moss: { hex: '#5f6c51', label: 'Moss' },
  peony: { hex: '#e398b2', label: 'Peony' },
  champagne: { hex: '#e8ded2', label: 'Champagne', border: true },
  mauve: { hex: '#9e758f', label: 'Mauve' },
  pearl: { hex: '#ede8e1', label: 'Pearl', border: true },
  rose: { hex: '#d99191', label: 'Rose' },
  navy: { hex: '#1c283c', label: 'Navy' },
  olive: { hex: '#56623e', label: 'Olive' },
  oatmeal: { hex: '#e3d7ca', label: 'Oatmeal', border: true },
  beige: { hex: '#dacbbb', label: 'Beige', border: true },
  brown: { hex: '#5e4033', label: 'Brown' },
  grey: { hex: '#8c8b88', label: 'Grey' },
  gray: { hex: '#8c8b88', label: 'Gray' },
  rust: { hex: '#ab4a2c', label: 'Rust' },
  tan: { hex: '#c39c71', label: 'Tan' },
  wheat: { hex: '#d2b17f', label: 'Wheat' },
  caramel: { hex: '#b87b44', label: 'Caramel' },
  sage: { hex: '#899e85', label: 'Sage' },
  mint: { hex: '#5dbca4', label: 'Mint' },
  turquoise: { hex: '#48c3b5', label: 'Turquoise' },
  terracotta: { hex: '#c4694f', label: 'Terracotta' },
  cream: { hex: '#faf6ed', label: 'Cream', border: true },
  denim: { hex: '#3d566e', label: 'Denim' },
  burgundy: { hex: '#631f2f', label: 'Burgundy' },
  maroon: { hex: '#722634', label: 'Maroon' },
  crimson: { hex: '#c0292b', label: 'Crimson' },
  camel: { hex: '#c19a6b', label: 'Camel' },
  default: { hex: '#b0875a', label: 'Default' },
}

/**
 * Resolve a color name to a hex code and border requirement.
 */
export function getColorMeta(colorName) {
  if (!colorName) return COLOR_PALETTE.default
  const key = String(colorName).trim().toLowerCase()
  if (COLOR_PALETTE[key]) return COLOR_PALETTE[key]

  // Fallback hash to pick an aesthetic natural tone
  let hash = 0
  for (let i = 0; i < key.length; i++) {
    hash = key.charCodeAt(i) + ((hash << 5) - hash)
  }
  const naturalTones = [
    '#34383c', '#5f6c51', '#bba788', '#9e758f', '#c5beb4',
    '#1c283c', '#56623e', '#ab4a2c', '#d99191', '#899e85'
  ]
  const chosen = naturalTones[Math.abs(hash) % naturalTones.length]
  return { hex: chosen, label: colorName }
}
