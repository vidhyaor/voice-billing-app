import { useState } from 'react'
import { StatCard } from '@/components/dashboard/StatCard'
import {
  DateRangeFilter,
  ExportButtons,
  ReportBarChart,
  ReportsNav,
} from '@/components/reports'
import { Alert, Card, CardHeader, Spinner } from '@/components/ui'
import { useSalesReport } from '@/hooks/useReports'
import { formatCurrency, parseProductPrice } from '@/utils/billing'
import {
  getDefaultReportDateRange,
  toReportEndISO,
  toReportStartISO,
} from '@/utils/date'
import type { PaymentType } from '@/types'
import { paymentTypeLabel } from '@/utils/invoice'

const defaults = getDefaultReportDateRange()

export function SalesReportPage() {
  const [startDate, setStartDate] = useState(defaults.startDate)
  const [endDate, setEndDate] = useState(defaults.endDate)
  const [appliedRange, setAppliedRange] = useState({
    startDate: defaults.startDate,
    endDate: defaults.endDate,
  })

  const { data, isLoading, isError, refetch, isFetching } = useSalesReport({
    startDate: toReportStartISO(appliedRange.startDate),
    endDate: toReportEndISO(appliedRange.endDate),
  })

  const chartData =
    data?.byPaymentType.map((row) => ({
      name: paymentTypeLabel(row.paymentType as PaymentType),
      value: parseProductPrice(row.total),
    })) ?? []

  const exportHeaders = [
    'Payment Type',
    'Invoice Count',
    'Total',
  ]
  const exportRows =
    data?.byPaymentType.map((row) => [
      row.paymentType,
      String(row.invoiceCount),
      row.total,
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
            filename="sales-report"
            sheetName="Sales"
            headers={exportHeaders}
            rows={exportRows}
            disabled={isLoading || !data}
          />
        </div>

        {isError && (
          <Alert variant="error">
            Unable to load sales report.{' '}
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
                title="Invoices"
                value={String(data.summary.invoiceCount)}
                accent="indigo"
              />
              <StatCard
                title="Subtotal"
                value={formatCurrency(parseProductPrice(data.summary.subtotal))}
                accent="sky"
              />
              <StatCard
                title="Discount"
                value={formatCurrency(parseProductPrice(data.summary.discount))}
                accent="amber"
              />
              <StatCard
                title="Total Sales"
                value={formatCurrency(parseProductPrice(data.summary.total))}
                accent="emerald"
              />
            </div>

            <Card>
              <CardHeader
                title="Sales by Payment Type"
                description="Revenue breakdown for the selected period"
              />
              <ReportBarChart
                data={chartData}
                valueFormatter={(value) => formatCurrency(value)}
              />
            </Card>
          </div>
        ) : null}
      </Card>
    </div>
  )
}
