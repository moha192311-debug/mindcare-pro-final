/**
 * ProtectedRoute — redirects unauthenticated users to /login
 * and optionally restricts by role ('patient' | 'doctor')
 *
 * Usage:
 *   <Route path="/patient/*" element={<ProtectedRoute role="patient"><PatientLayout /></ProtectedRoute>} />
 */

import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@context/AuthContext'

export default function ProtectedRoute({ children, role }) {
  const { user, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="auth-loading">
        <div className="auth-spinner" />
      </div>
    )
  }

  if (!user) {
    // Save where user was going so we can redirect after login
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (role && user.role !== role) {
    // Wrong role — send to their own dashboard
    return <Navigate to={user.role === 'doctor' ? '/doctor' : '/patient'} replace />
  }

  return children
}
