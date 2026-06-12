import { Outlet } from 'react-router-dom'
import { APP_NAME } from '@/utils/constants'

export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-6 py-4">
        <p className="text-lg font-semibold text-indigo-600">{APP_NAME}</p>
      </header>

      <main className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
