import { Navigate, Outlet } from 'react-router-dom'
import { Spinner } from '@/components/ui'
import { useAuth, useAuthHydration } from '@/hooks'
import { ROUTES } from '@/routes/paths'

export function PublicRoute() {
  const hasHydrated = useAuthHydration()
  const { isAuthenticated } = useAuth()

  if (!hasHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size="lg" className="text-indigo-600" />
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />
  }

  return <Outlet />
}
