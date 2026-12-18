import { useState } from 'react'

// Tracks the busy and error state of an async form action.
export function useSubmit(action) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event) {
    event?.preventDefault()
    if (busy) return
    setError('')
    setBusy(true)
    try {
      await action()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return { submit, busy, error, setError }
}
