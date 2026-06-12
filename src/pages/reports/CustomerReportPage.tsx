import { useMemo, useState } from 'react'
import { StatCard } from '@/components/dashboard/StatCard'
import {
  DateRangeFilter,
  ExportButtons,
  ReportBarChart,
  ReportsNav,
} from '@/components/reports'
import { Alert, Card, CardHeader, Spinner } from '@/components/ui'
import { useCustomerReport } from '@/hooks/useReports'
import { formatCurrency, parseProductPrice } from '@/utils/billing'
import {
  getDefaultReportDateRange,
  toReportEndISO,
  toReportStartISO,
} from '@/utils/date'

const defaults = getDefaultReportDateRange()

export function CustomerReportPage() {
  const [startDate, setStartDate] = useState(defaults.startDate)
  const [endDate, setEndDate] = useState(defaults.endDate)
  const [appliedRange, setAppliedRange] = useState({
    startDate: defaults.startDate,
    endDate: defaults.endDate,
  })

  const { data, isLoading, isError, refetch, isFetching } = useCustomerReport({
    startDate: toReportStartISO(appliedRange.startDate),
    endDate: toReportEndISO(appliedRange.endDate),
  })

  const topCustomers = useMemo(() => {
    return [...(data?.customers ?? [])]
      .filter((row) => parseProductPrice(row.outstandingBalance) > 0)
      .sort(
        (a, b) =>
          parseProductPrice(b.outstandingBalance) -
          parseProductPrice(a.outstandingBalance),
      )
      .slice(0, 8)
  }, [data?.customers])

  const chartData = topCustomers.map((row) => ({
    name: row.name,
    value: parseProductPrice(row.outstandingBalance),
  }))

  const exportHeaders = [
    'Customer',
    'Phone',
    'Outstanding',
    'Payments (Period)',
    'Credit Sales (Period)',
  ]
  const exportRows =
    data?.customers.map((row) => [
      row.name,
      row.phone,
      row.outstandingBalance,
      row.paymentsInPeriod,
      row.creditSalesInPeriod,
    ]) ?? []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Reports</h2>
        <p className="mt-1 text-slate-500">
          Analyze sales, customers, and product performance.
        </p>
      </div>

      <ReportsNav />

      <Card>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <DateRangeFilter
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
            onApply={() => setAppliedRange({ startDate, endDate })}
            isLoading={isFetching}
          />
          <ExportButtons
            filename="customer-report"
            sheetName="Customers"
            headers={exportHeaders}
            rows={exportRows}
            disabled={isLoading || !data}
          />
        </div>

        {isError && (
          <Alert variant="error">
            Unable to load customer report.{' '}
            <button
              type="button"
              onClick={() => void refetch()}
              className="font-medium underline"
            >
              Retry
            </button>
          </Alert>
        )}

        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="text-indigo-600" />
          </div>
        ) : data ? (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Total Customers"
                value={String(data.summary.totalCustomers)}
                accent="indigo"
              />
              <StatCard
                title="With Outstanding"
                value={String(data.summary.customersWithOutstanding)}
                accent="amber"
              />
              <StatCard
                title="Outstanding Balance"
                value={formatCurrency(
                  parseProductPrice(data.summary.totalOutstanding),
                )}
                accent="violet"
              />
              <StatCard
                title="Payments Collected"
                value={formatCurrency(
                  parseProductPrice(data.summary.paymentsCollected),
                )}
                accent="emerald"
              />
            </div>

            <Card>
              <CardHeader
                title="Top Outstanding Balances"
                description="Customers with the highest current outstanding balance"
              />
              <ReportBarChart
                data={chartData}
                valueFormatter={(value) => formatCurrency(value)}
                color="#7c3aed"
              />
            </Card>

            <Card>
              <CardHeader title="Customer Ledger Summary" />
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium text-slate-600">
                        Customer
                      </th>
                      <th className="px-4 py-3 text-right font-medium text-slate-600">
                        Outstanding
                      </th>
                      <th className="px-4 py-3 text-right font-medium text-slate-600">
                        Payments
                      </th>
                      <th className="px-4 py-3 text-right font-medium text-slate-600">
                        Credit Sales
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.customers.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/80">
                        <td className="px-4 py-3">
                          <p className="font-medium text-slate-900">
                            {row.name}
                          </p>
                          <p className="text-xs text-slate-500">{row.phone}</p>
                        </td>
                        <td className="px-4 py-3 text-right font-medium text-amber-700">
                          {formatCurrency(
                            parseProductPrice(row.outstandingBalance),
                          )}
                        </td>
                        <td className="px-4 py-3 text-right text-emerald-600">
                          {formatCurrency(
                            parseProductPrice(row.paymentsInPeriod),
                          )}
                        </td>
                        <td className="px-4 py-3 text-right text-slate-700">
                          {formatCurrency(
                            parseProductPrice(row.creditSalesInPeriod),
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        ) : null}
      </Card>
    </div>
  )
}
