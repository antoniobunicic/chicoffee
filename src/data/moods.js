// The three CHI Moods, in the order used on the packaging and in the shop.
// Colors live in index.css as --mood-<key> / --mood-<key>-soft.
export const MOOD_KEYS = ['classic', 'funky', 'distinct']

// Shopify collection handles start with the mood name, e.g. "classic-blue-box".
export function moodFromHandle(handle = '') {
  return MOOD_KEYS.find((key) => handle === key || handle.startsWith(`${key}-`)) ?? null
}

// Exposes a mood's colors to CSS modules as --mood / --mood-soft.
export function moodStyle(key) {
  return { '--mood': `var(--mood-${key})`, '--mood-soft': `var(--mood-${key}-soft)` }
}
