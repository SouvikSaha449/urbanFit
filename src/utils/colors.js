// Comprehensive color dictionary for apparel & footwear color swatches
export const COLOR_PALETTE = {
  // Neutrals & basics
  black:       { hex: '#191817', label: 'Black' },
  white:       { hex: '#ffffff', label: 'White', border: true },
  ivory:       { hex: '#f8f4ea', label: 'Ivory', border: true },
  cream:       { hex: '#faf6ed', label: 'Cream', border: true },
  pearl:       { hex: '#ede8e1', label: 'Pearl', border: true },
  oatmeal:     { hex: '#e3d7ca', label: 'Oatmeal', border: true },
  champagne:   { hex: '#e8ded2', label: 'Champagne', border: true },
  ecru:        { hex: '#f2ece0', label: 'Ecru', border: true },

  // Greys & charcoals
  charcoal:    { hex: '#34383c', label: 'Charcoal' },
  grey:        { hex: '#8c8b88', label: 'Grey' },
  gray:        { hex: '#8c8b88', label: 'Gray' },
  ash:         { hex: '#9d9b97', label: 'Ash' },
  stone:       { hex: '#c5beb4', label: 'Stone' },

  // Blues & navies
  navy:        { hex: '#1c283c', label: 'Navy' },
  denim:       { hex: '#3d566e', label: 'Denim' },

  // Browns & tans
  brown:       { hex: '#5e4033', label: 'Brown' },
  tan:         { hex: '#c39c71', label: 'Tan' },
  camel:       { hex: '#c19a6b', label: 'Camel' },
  caramel:     { hex: '#b87b44', label: 'Caramel' },
  wheat:       { hex: '#d2b17f', label: 'Wheat' },
  khaki:       { hex: '#bba788', label: 'Khaki' },
  sand:        { hex: '#dfd1be', label: 'Sand' },
  beige:       { hex: '#dacbbb', label: 'Beige', border: true },

  // Greens
  olive:       { hex: '#56623e', label: 'Olive' },
  moss:        { hex: '#5f6c51', label: 'Moss' },
  sage:        { hex: '#899e85', label: 'Sage' },
  mint:        { hex: '#5dbca4', label: 'Mint' },

  // Pinks & reds
  rose:        { hex: '#d99191', label: 'Rose' },
  peony:       { hex: '#e398b2', label: 'Peony' },
  mauve:       { hex: '#9e758f', label: 'Mauve' },
  rust:        { hex: '#ab4a2c', label: 'Rust' },
  terracotta:  { hex: '#c4694f', label: 'Terracotta' },
  crimson:     { hex: '#c0292b', label: 'Crimson' },
  burgundy:    { hex: '#631f2f', label: 'Burgundy' },
  maroon:      { hex: '#722634', label: 'Maroon' },

  // Others
  turquoise:   { hex: '#48c3b5', label: 'Turquoise' },
  default:     { hex: '#b0875a', label: 'Default' },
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
