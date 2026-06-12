import { Card, CardHeader } from '@/components/ui'
import { useAuth } from '@/hooks'
import { APP_ENV, APP_NAME, API_BASE_URL } from '@/utils/constants'

export function SettingsPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
        <p className="mt-1 text-slate-500">
          Application configuration and account details.
        </p>
      </div>

      <Card>
        <CardHeader title="Application" />
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-slate-500">App Name</dt>
            <dd className="mt-1 font-medium text-slate-900">{APP_NAME}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Environment</dt>
            <dd className="mt-1 font-medium capitalize text-slate-900">
              {APP_ENV}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-slate-500">API Base URL</dt>
            <dd className="mt-1 break-all font-medium text-slate-900">
              {API_BASE_URL}
            </dd>
          </div>
        </dl>
      </Card>

      <Card>
        <CardHeader title="Account" />
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-slate-500">Name</dt>
            <dd className="mt-1 font-medium text-slate-900">{user?.name}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Email</dt>
            <dd className="mt-1 font-medium text-slate-900">{user?.email}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Role</dt>
            <dd className="mt-1 font-medium text-slate-900">{user?.role}</dd>
          </div>
        </dl>
      </Card>
    </div>
  )
}
