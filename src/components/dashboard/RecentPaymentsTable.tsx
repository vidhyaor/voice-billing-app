import { Card, CardHeader, Spinner } from '@/components/ui'
import type { Payment } from '@/types'
import { formatCurrency, parseProductPrice } from '@/utils/billing'
import { formatDateTime } from '@/utils/date'

interface RecentPaymentsTableProps {
  payments: Payment[]
  isLoading?: boolean
}

export function RecentPaymentsTable({
  payments,
  isLoading,
}: RecentPaymentsTableProps) {
  return (
    <Card>
      <CardHeader
        title="Recent Payments"
        description="Latest payment collections from customers"
      />

      {isLoading ? (
        <div className="flex h-40 items-center justify-center">
          <Spinner className="text-indigo-600" />
        </div>
      ) : payments.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">
          No payments recorded yet.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-4 py-3 text-left font-medium text-slate-600">
                  Customer
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-600">
                  Phone
                </th>
                <th className="px-4 py-3 text-right font-medium text-slate-600">
                  Amount
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-600">
                  Notes
                </th>
                <th className="px-4 py-3 text-right font-medium text-slate-600">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payments.map((payment) => (
                <tr key={payment.id} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {payment.customer.name}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {payment.customer.phone}
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-emerald-600">
                    {formatCurrency(parseProductPrice(payment.amount))}
                  </td>
                  <td className="max-w-40 truncate px-4 py-3 text-slate-500">
                    {payment.notes ?? '—'}
                  </td>
                  <td className="px-4 py-3 text-right text-slate-500">
                    {formatDateTime(payment.paymentDate)}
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
