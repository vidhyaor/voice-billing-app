import {
  RecentInvoicesTable,
  RecentPaymentsTable,
  StatCard,
} from '@/components/dashboard'
import { Alert, Spinner } from '@/components/ui'
import { useAuth, useDashboard } from '@/hooks'
import { formatCurrency, parseProductPrice } from '@/utils/billing'

export function DashboardPage() {
  const { user } = useAuth()
  const { data, isLoading, isError, refetch } = useDashboard()

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <Spinner size="lg" className="text-indigo-600" />
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="space-y-4">
        <Alert variant="error">
          Unable to load dashboard data. Please try again.
        </Alert>
        <button
          type="button"
          onClick={() => void refetch()}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
        <p className="mt-1 text-slate-500">
          Welcome back, {user?.name ?? 'User'}. Here is your business overview
          for today.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Today's Sales"
          value={formatCurrency(parseProductPrice(data.todaySales))}
          description="Total revenue today"
          accent="indigo"
        />
        <StatCard
          title="Today's Invoices"
          value={String(data.todayInvoiceCount)}
          description="Invoices created today"
          accent="sky"
        />
        <StatCard
          title="Outstanding Balance"
          value={formatCurrency(parseProductPrice(data.outstandingBalance))}
          description="Total customer dues"
          accent="amber"
        />
        <StatCard
          title="Total Customers"
          value={String(data.totalCustomers)}
          description="Registered customers"
          accent="emerald"
        />
        <StatCard
          title="Total Products"
          value={String(data.totalProducts)}
          description="Products in catalog"
          accent="violet"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <RecentInvoicesTable invoices={data.recentInvoices} />
        <RecentPaymentsTable payments={data.recentPayments} />
      </div>
    </div>
  )
}
