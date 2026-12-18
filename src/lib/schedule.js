// Times are minutes after midnight, dates are 'YYYY-MM-DD'.
export const DAY_END = 24 * 60
export const SLOT = 30

export const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

function splitTime(minutes) {
  const hour = Math.floor(minutes / 60) % 24
  const clock = `${hour % 12 || 12}:${String(minutes % 60).padStart(2, '0')}`
  return [clock, hour < 12 ? 'AM' : 'PM']
}

export const formatTime = (minutes) => splitTime(minutes).join(' ')

// "3:00 – 6:00 PM", or "10:00 AM – 1:00 PM" when the two halves of the day differ.
export function formatTimeRange(start, end) {
  const [startClock, startHalf] = splitTime(start)
  const [endClock, endHalf] = splitTime(end)
  return startHalf === endHalf
    ? `${startClock} – ${endClock} ${endHalf}`
    : `${startClock} ${startHalf} – ${endClock} ${endHalf}`
}

export const formatBlocks = (blocks) =>
  blocks.map(({ start, end }) => formatTimeRange(start, end)).join(', ')

export function toDate(iso) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function toIso(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${String(date.getDate()).padStart(2, '0')}`
}

export const weekday = (iso) => toDate(iso).toLocaleDateString('en-US', { weekday: 'short' })
export const monthShort = (iso) => toDate(iso).toLocaleDateString('en-US', { month: 'short' })
export const dayOfMonth = (iso) => toDate(iso).getDate()

// "Thu, Oct 8"
export const formatDate = (iso) => `${weekday(iso)}, ${monthShort(iso)} ${dayOfMonth(iso)}`

export const daysBetween = (start, end) => Math.round((toDate(end) - toDate(start)) / 86_400_000)

export const isInRange = (iso, { start, end }) => iso >= start && iso <= end

// "15–18", "20", or "30 – Nov 2" across months.
export function formatDayRange({ start, end }) {
  if (start === end) return String(dayOfMonth(start))
  return monthShort(start) === monthShort(end)
    ? `${dayOfMonth(start)}–${dayOfMonth(end)}`
    : `${dayOfMonth(start)} – ${monthShort(end)} ${dayOfMonth(end)}`
}

export function formatDuration(minutes) {
  if (minutes < 60) return `${minutes} min`
  const rest = minutes % 60
  return `${Math.floor(minutes / 60)}h${rest ? ` ${rest}m` : ''}`
}

export const formatPrice = (amount) => `₹${amount.toLocaleString('en-IN')}`
export const firstName = (name) => name.split(' ')[0]
