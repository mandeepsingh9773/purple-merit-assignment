import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

// For navigating after an async action: does nothing if the page was closed in the meantime,
// so a slow request can't reopen a dismissed modal.
export function useNavigateWhileMounted() {
  const navigate = useNavigate()
  const mounted = useRef(false)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  return (to) => {
    if (mounted.current) navigate(to)
  }
}
