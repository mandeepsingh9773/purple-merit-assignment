import { TODAY } from '@/services/mockBookings'
import { formatDate, formatPrice, formatTimeRange } from '@/lib/schedule'

// "Video · 30 min"
export const describeCall = (call) =>
  `${call.kind === 'video' ? 'Video' : 'Voice'} · ${call.minutes} min`

export const callTime = (call) => formatTimeRange(call.start, call.start + call.minutes)

// "Thu, Oct 8 · 4:00 – 4:30 PM"
export const callWhen = (call) => `${formatDate(call.date)} · ${callTime(call)}`

// "4:00 – 4:30 PM · Video · 30 min · ₹1,500"
export const callSummary = (call) =>
  `${callTime(call)} · ${describeCall(call)} · ${formatPrice(call.price)}`

export const isToday = (call) => call.date === TODAY
