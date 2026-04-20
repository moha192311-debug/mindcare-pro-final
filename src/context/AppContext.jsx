/**
 * AppContext — UI-level global state
 * Handles: toast notifications, modal visibility
 *
 * Usage:
 *   const { showToast, openModal, closeModal } = useApp()
 */

import { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [toast, setToast]   = useState(null)   // { message, type: 'success'|'error'|'info' }
  const [modal, setModal]   = useState(null)   // modal id string

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }, [])

  const openModal  = useCallback((id) => setModal(id), [])
  const closeModal = useCallback(() => setModal(null), [])

  return (
    <AppContext.Provider value={{ toast, modal, showToast, openModal, closeModal }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
