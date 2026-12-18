import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  DEMO_TIMES,
  TODAY,
  loadBookings,
  saveDelay,
  storeBookings,
} from '@/services/mockBookings'

const BookingsContext = createContext(null)

const byTime = (a, b) => a.date.localeCompare(b.date) || a.start - b.start
const byDeadline = (a, b) => a.respondIn - b.respondIn
const without = (list, id) => list.filter((item) => item.id !== id)

// upcoming -> joinable (lobby opens 10 minutes before) -> live
function getCallStatus(call, now) {
  if (!call || call.date !== TODAY) return { phase: 'upcoming', startsIn: null }
  const startsIn = call.start - now
  if (startsIn <= 0) return { phase: 'live', startsIn }
  return { phase: startsIn <= 10 ? 'joinable' : 'upcoming', startsIn }
}

export function BookingsProvider({ userId, children }) {
  const [bookings, setBookings] = useState(() => loadBookings(userId))
  const [demoTime, setDemoTime] = useState(DEMO_TIMES[0].id)

  useEffect(() => storeBookings(userId, bookings), [userId, bookings])

  const value = useMemo(() => {
    const { now } = DEMO_TIMES.find((time) => time.id === demoTime)
    const nextCall = bookings.upcoming[0]
    const update = (changes) => setBookings((current) => ({ ...current, ...changes(current) }))

    return {
      ...bookings,
      nextCall,
      callStatus: (call) => getCallStatus(call, now),
      demoTime,
      setDemoTime,

      acceptRequest(request) {
        update(({ requests, upcoming }) => ({
          requests: without(requests, request.id),
          upcoming: [...without(upcoming, request.id), request].sort(byTime),
        }))
      },
      // These two return a function that undoes the change.
      declineRequest(request) {
        update(({ requests }) => ({ requests: without(requests, request.id) }))
        return () =>
          update(({ requests }) => ({
            requests: [...without(requests, request.id), request].sort(byDeadline),
          }))
      },
      cancelCall(call) {
        update(({ upcoming }) => ({ upcoming: without(upcoming, call.id) }))
        return () =>
          update(({ upcoming }) => ({
            upcoming: [...without(upcoming, call.id), call].sort(byTime),
          }))
      },

      async saveAvailability(availability) {
        await saveDelay()
        update(() => ({ availability, isSetUp: true }))
      },
      addTimeOff(entry) {
        update(({ timeOff }) => ({
          timeOff: [...timeOff, { id: crypto.randomUUID(), ...entry }].sort((a, b) =>
            a.start.localeCompare(b.start)
          ),
        }))
      },
      removeTimeOff(id) {
        update(({ timeOff }) => ({ timeOff: without(timeOff, id) }))
      },
    }
  }, [bookings, demoTime])

  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>
}

export function useBookings() {
  const context = useContext(BookingsContext)
  if (!context) throw new Error('useBookings must be used inside BookingsProvider')
  return context
}
