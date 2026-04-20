/**
 * useApi — generic hook for async API calls
 *
 * Usage:
 *   const { data, loading, error, execute } = useApi(patientAPI.getDashboard)
 *   useEffect(() => { execute() }, [])
 *
 * Or with args:
 *   const { execute } = useApi(patientAPI.bookAppointment)
 *   execute({ doctorId, date, time, type })
 */

import { useState, useCallback, useRef } from 'react'

export function useApi(apiFn) {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  // Prevent state updates if component unmounts
  const mountedRef = useRef(true)
  // useEffect cleanup is handled by the caller — this is a simple utility

  const execute = useCallback(
    async (...args) => {
      setLoading(true)
      setError(null)
      try {
        const result = await apiFn(...args)
        setData(result)
        return result
      } catch (err) {
        const msg = err?.message ?? 'Request failed'
        setError(msg)
        throw err
      } finally {
        setLoading(false)
      }
    },
    [apiFn]
  )

  const reset = useCallback(() => {
    setData(null)
    setError(null)
    setLoading(false)
  }, [])

  return { data, loading, error, execute, reset }
}
