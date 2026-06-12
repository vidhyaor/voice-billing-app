import { useMemo, useState } from 'react'
import { StatCard } from '@/components/dashboard/StatCard'
import {
  DateRangeFilter,
  ExportButtons,
  ReportBarChart,
  ReportsNav,
} from '@/components/reports'
import { Alert, Card, CardHeader, Spinner } from '@/components/ui'
import { useProductReport } from '@/hooks/useReports'
import { formatCurrency, parseProductPrice } from '@/utils/billing'
import {
  getDefaultReportDateRange,
  toReportEndISO,
  toReportStartISO,
} from '@/utils/date'

const defaults = getDefaultReportDateRange()

export function ProductReportPage() {
  const [startDate, setStartDate] = useState(defaults.startDate)
  const [endDate, setEndDate] = useState(defaults.endDate)
  const [appliedRange, setAppliedRange] = useState({
    startDate: defaults.startDate,
    endDate: defaults.endDate,
  })

  const { data, isLoading, isError, refetch, isFetching } = useProductReport({
    startDate: toReportStartISO(appliedRange.startDate),
    endDate: toReportEndISO(appliedRange.endDate),
  })

  const topProducts = useMemo(() => {
    return [...(data?.products ?? [])].slice(0, 8)
  }, [data?.products])

  const chartData = topProducts.map((row) => ({
    name: row.name,
    value: parseProductPrice(row.revenue),
  }))

  const exportHeaders = [
    'Product Code',
    'Product',
    'Unit',
    'Quantity Sold',
    'Revenue',
    'Line Items',
  ]
  const exportRows =
    data?.products.map((row) => [
      row.productCode,
      row.name,
      row.unit,
      row.quantitySold,
      row.revenue,
      String(row.lineItemCount),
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
            filename="product-report"
            sheetName="Products"
            headers={exportHeaders}
            rows={exportRows}
            disabled={isLoading || !data}
          />
        </div>

        {isError && (
          <Alert variant="error">
            Unable to load product report.{' '}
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
                title="Products Sold"
                value={String(data.summary.productsSold)}
                accent="indigo"
              />
              <StatCard
                title="Total Quantity"
                value={data.summary.totalQuantity}
                accent="sky"
              />
              <StatCard
                title="Line Items"
                value={String(data.summary.lineItemCount)}
                accent="amber"
              />
              <StatCard
                title="Total Revenue"
                value={formatCurrency(
                  parseProductPrice(data.summary.totalRevenue),
                )}
                accent="emerald"
              />
            </div>

            <Card>
              <CardHeader
                title="Top Products by Revenue"
                description="Best performing products in the selected period"
              />
              <ReportBarChart
                data={chartData}
                valueFormatter={(value) => formatCurrency(value)}
                color="#059669"
              />
            </Card>

            <Card>
              <CardHeader title="Product Sales Detail" />
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium text-slate-600">
                        Product
                      </th>
                      <th className="px-4 py-3 text-right font-medium text-slate-600">
                        Qty Sold
                      </th>
                      <th className="px-4 py-3 text-right font-medium text-slate-600">
                        Revenue
                      </th>
                      <th className="px-4 py-3 text-right font-medium text-slate-600">
                        Line Items
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.products.map((row) => (
                      <tr key={row.productId} className="hover:bg-slate-50/80">
                        <td className="px-4 py-3">
                          <p className="font-medium text-slate-900">
                            {row.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {row.productCode} · {row.unit}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-right text-slate-700">
                          {row.quantitySold}
                        </td>
                        <td className="px-4 py-3 text-right font-medium text-emerald-600">
                          {formatCurrency(parseProductPrice(row.revenue))}
                        </td>
                        <td className="px-4 py-3 text-right text-slate-600">
                          {row.lineItemCount}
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
