// Sample data from the Figma file. The design is set on Monday, Oct 5, 2026, so the
// Bookings screens use that as "today" instead of the real date.
export const TODAY = '2026-10-05'

// Times of day that show the three states of the 4:00 PM call.
export const DEMO_TIMES = [
  { id: 'later', label: '2h before', now: 13 * 60 + 45 },
  { id: 'soon', label: '8 min before', now: 15 * 60 + 52 },
  { id: 'live', label: 'Call started', now: 16 * 60 + 2 },
]

const REQUESTS = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    handle: '@priya.wellness',
    fanSince: 'Aug 2026',
    history: 'First-time booking',
    kind: 'video',
    minutes: 30,
    price: 1500,
    date: '2026-10-08',
    start: 16 * 60,
    respondIn: 22,
    hasConflict: true,
    message:
      'Excited to chat about my wellness routine and get your advice on staying consistent!',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    handle: '@rohan.lifts',
    fanSince: 'Mar 2026',
    history: 'Booked 2 calls before',
    kind: 'voice',
    minutes: 15,
    price: 800,
    date: '2026-10-09',
    start: 11 * 60,
    respondIn: 40,
    message: 'Quick fitness Q&A, following up on your last reel about recovery days.',
  },
]

const UPCOMING = [
  {
    id: 'kabir',
    name: 'Kabir Singh',
    handle: '@kabir.singh',
    fanSince: 'Jun 2026',
    history: 'First-time booking',
    kind: 'video',
    minutes: 30,
    price: 1500,
    date: TODAY,
    start: 16 * 60,
  },
  {
    id: 'ananya',
    name: 'Ananya Rao',
    handle: '@ananya.rao',
    fanSince: 'Jan 2026',
    history: 'Booked 1 call before',
    kind: 'voice',
    minutes: 15,
    price: 800,
    date: '2026-10-07',
    start: 18 * 60,
  },
  {
    id: 'meera',
    name: 'Meera Iyer',
    handle: '@meera.iyer',
    fanSince: 'May 2026',
    history: 'First-time booking',
    kind: 'video',
    minutes: 30,
    price: 1500,
    date: '2026-10-10',
    start: 12 * 60,
  },
]

// Confirmed calls outside this week. Only the time-off dialog needs them.
export const LATER_CALLS = [
  { id: 'ananya-2', name: 'Ananya Rao', kind: 'voice', date: '2026-10-21', start: 18 * 60 },
  { id: 'mamaearth', name: 'Mamaearth', kind: 'video', date: '2026-10-22', start: 14 * 60 },
]

export const RECOMMENDED_RULES = { gap: '15 min', notice: '24 hours', window: '30 days ahead' }

const hours = (...blocks) => blocks.map(([start, end]) => ({ start: start * 60, end: end * 60 }))
const DEFAULT_AVAILABILITY = {
  timezone: 'Asia/Kolkata (IST)',
  rules: RECOMMENDED_RULES,
  days: [
    { enabled: true, blocks: hours([10, 13], [15, 18]) },
    { enabled: true, blocks: hours([10, 13], [14, 18]) },
    { enabled: true, blocks: hours([10, 18]) },
    { enabled: true, blocks: hours([11, 13], [14, 18]) },
    { enabled: true, blocks: hours([10, 16]) },
    { enabled: true, blocks: hours([11, 14]) },
    { enabled: false, blocks: [] },
  ],
}

const keyFor = (userId) => `creators.bookings.${userId}`

export function loadBookings(userId) {
  try {
    const saved = JSON.parse(localStorage.getItem(keyFor(userId)))
    if (saved) return saved
  } catch {
    // Unreadable data: fall through to the defaults.
  }
  return {
    // Demo accounts are already set up. New accounts start at the intro.
    isSetUp: userId.startsWith('demo-'),
    requests: REQUESTS,
    upcoming: UPCOMING,
    availability: DEFAULT_AVAILABILITY,
    timeOff: [{ id: 'travelling', start: '2026-10-15', end: '2026-10-18', note: 'Travelling' }],
  }
}

export function storeBookings(userId, bookings) {
  localStorage.setItem(keyFor(userId), JSON.stringify(bookings))
}

export const saveDelay = () => new Promise((resolve) => setTimeout(resolve, 900))
