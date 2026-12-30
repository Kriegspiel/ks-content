// Shared geometry for the browser, contact sheet and standalone PNG exporter.
export const milestones = [1, 5, 10, 25, 50, 100, 250, 500, 1000]

// Stroke paths keep the same numerals on a server without fonts and on a phone.
const numerals = [
  "M8 30C8 1 50 1 50 30V62C50 91 8 91 8 62Z",
  "M10 25 32 9V83M13 83H50",
  "M8 28C10 0 51 3 50 28Q50 40 37 51L8 83H52",
  "M9 24C14 1 49 6 48 26Q48 45 25 45C61 41 57 84 29 84Q13 84 7 69",
  "M42 84V9L5 60H54",
  "M48 10H13L10 44C51 21 67 84 29 84Q14 84 7 73",
  "M46 18C39 4 8 3 8 43V60C8 92 51 92 51 61C51 33 10 33 9 59",
  "M6 10H53Q26 46 19 84",
  "M29 44C2 44 4 8 29 8C54 8 56 44 29 44C0 44 0 84 29 84C58 84 58 44 29 44",
  "M10 75C17 89 50 92 50 48V32C50 0 7 0 7 31C7 59 49 59 49 32",
]

export function badge(manifest, id, level, size = 768) {
  if (!Object.hasOwn(manifest, id) || !Number.isSafeInteger(level) || level < 1) {
    throw new RangeError("Expected a known badge and positive integer level")
  }
  const tier = milestones.findLast(n => level >= n)
  const digits = String(level)
  const scale = Math.min(1.1, 5.1 / digits.length, 1.65 - Math.min(7, digits.length) * 0.14)
  return {
    art: (size <= 160 ? "thumbnails/" : "artwork/") + manifest[id].file,
    overlay: tier === 1 ? null : "overlays/" + tier + ".svg",
    tier,
    transform: "translate(" + (500 - (digits.length * 68 - 10) * scale / 2) + " " + (788 - 46 * scale) + ") scale(" + scale + ")",
    digits: Array.from(digits, (digit, i) => ({ x: i * 68, d: numerals[digit] })),
  }
}
