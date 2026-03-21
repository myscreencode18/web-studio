

import { Navigate } from 'react-router-dom'
import { useAdminAuth } from '@/context/AdminAuthContext'

export default function AdminProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAdminAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#060608' }}>
        <div
          className="w-8 h-8 border-2 rounded-full animate-spin"
          style={{ borderColor: 'rgba(0,229,255,0.2)', borderTopColor: '#00e5ff' }}
        />
      </div>
    )
  }

  if (!isAuthenticated) return <Navigate to="/admin/login" replace />
  return children
}
