import { Card, CardHeader, Spinner } from '@/components/ui'
import type { InvoiceListItem } from '@/types'
import { formatCurrency, parseProductPrice } from '@/utils/billing'
import { formatDateTime } from '@/utils/date'

interface RecentInvoicesTableProps {
  invoices: InvoiceListItem[]
  isLoading?: boolean
}

export function RecentInvoicesTable({
  invoices,
  isLoading,
}: RecentInvoicesTableProps) {
  return (
    <Card>
      <CardHeader
        title="Recent Invoices"
        description="Latest invoices across all customers"
      />

      {isLoading ? (
        <div className="flex h-40 items-center justify-center">
          <Spinner className="text-indigo-600" />
        </div>
      ) : invoices.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">
          No invoices found yet.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-4 py-3 text-left font-medium text-slate-600">
                  Invoice #
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-600">
                  Customer
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-600">
                  Payment
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-600">
                  Status
                </th>
                <th className="px-4 py-3 text-right font-medium text-slate-600">
                  Total
                </th>
                <th className="px-4 py-3 text-right font-medium text-slate-600">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {invoice.invoiceNumber}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {invoice.customer.name}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {invoice.paymentType}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={invoice.status} />
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-slate-900">
                    {formatCurrency(parseProductPrice(invoice.total))}
                  </td>
                  <td className="px-4 py-3 text-right text-slate-500">
                    {formatDateTime(invoice.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles =
    status === 'COMPLETED'
      ? 'bg-emerald-50 text-emerald-700'
      : status === 'CANCELLED'
        ? 'bg-red-50 text-red-700'
        : 'bg-amber-50 text-amber-700'

  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${styles}`}
    >
      {status}
    </span>
  )
}
