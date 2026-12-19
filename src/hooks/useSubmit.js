import { useRef, useState } from 'react'

function shake(element) {
  if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  element.animate(
    { transform: [0, -6, 6, -4, 4, 0].map((x) => `translateX(${x}px)`) },
    { duration: 300, easing: 'ease-in-out' }
  )
}

// Tracks the busy and error state of an async form action. The element given `fieldRef` shakes
// on every failed attempt, including a repeat of the same error.
export function useSubmit(action) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const fieldRef = useRef(null)

  async function submit(event) {
    event?.preventDefault()
    if (busy) return
    setError('')
    setBusy(true)
    try {
      await action()
    } catch (err) {
      setError(err.message)
      shake(fieldRef.current)
    } finally {
      setBusy(false)
    }
  }

  return { submit, busy, error, setError, fieldRef }
}
