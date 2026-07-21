// Masks a value so a page can *prove* a variable is readable on the server
// without ever printing the full secret into rendered HTML.
export function mask(value, visibleStart = 4, visibleEnd = 2) {
  if (value === undefined || value === null || value === '') return undefined
  const str = String(value)
  if (str.length <= visibleStart + visibleEnd) return '•'.repeat(str.length)
  const start = str.slice(0, visibleStart)
  const end = str.slice(-visibleEnd)
  return `${start}${'•'.repeat(Math.min(str.length - visibleStart - visibleEnd, 24))}${end}`
}
