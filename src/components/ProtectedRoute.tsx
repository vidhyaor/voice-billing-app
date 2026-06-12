import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Spinner } from '@/components/ui'
import { useAuth, useAuthHydration } from '@/hooks'
import { ROUTES } from '@/routes/paths'

export function ProtectedRoute() {
  const hasHydrated = useAuthHydration()
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (!hasHydrated || isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size="lg" className="text-indigo-600" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />
  }

  return <Outlet />
}
