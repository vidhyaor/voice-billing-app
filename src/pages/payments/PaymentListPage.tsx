import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CustomerFilter } from '@/components/invoices'
import { Alert, Button, Card, Pagination, Spinner } from '@/components/ui'
import { usePaymentList } from '@/hooks/usePayments'
import { ROUTES } from '@/routes/paths'
import { formatCurrency, parseProductPrice } from '@/utils/billing'
import { formatDateTime } from '@/utils/date'

const PAGE_SIZE = 10

export function PaymentListPage() {
  const location = useLocation()
  const statusMessage = (location.state as { message?: string } | null)
    ?.message

  const [page, setPage] = useState(1)
  const [customerFilter, setCustomerFilter] = useState<{
    id: string
    name: string
    phone: string
  } | null>(null)

  const { data, isLoading, isError, refetch } = usePaymentList({
    page,
    limit: PAGE_SIZE,
    customerId: customerFilter?.id,
  })

  const payments = data?.data ?? []
  const meta = data?.meta

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Payments</h2>
          <p className="mt-1 text-slate-500">
            Record and review customer payment history.
          </p>
        </div>
        <Link to={ROUTES.PAYMENT_CREATE}>
          <Button type="button">Record Payment</Button>
        </Link>
      </div>

      {statusMessage && (
        <Alert variant="success">{statusMessage}</Alert>
      )}

      {isError && (
        <Alert variant="error">
          Unable to load payments.{' '}
          <button
            type="button"
            onClick={() => void refetch()}
            className="font-medium underline"
          >
            Retry
          </button>
        </Alert>
      )}

      <Card>
        <div className="mb-4 max-w-md">
          <CustomerFilter
            label="Filter by customer"
            selectedCustomer={customerFilter}
            onSelect={(customer) => {
              setCustomerFilter({
                id: customer.id,
                name: customer.name,
                phone: customer.phone,
              })
              setPage(1)
            }}
            onClear={() => {
              setCustomerFilter(null)
              setPage(1)
            }}
          />
        </div>

        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="text-indigo-600" />
          </div>
        ) : payments.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center text-center">
            <p className="text-sm font-medium text-slate-700">
              No payments found
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {customerFilter
                ? 'No payments for this customer'
                : 'Record your first payment to get started'}
            </p>
            {!customerFilter && (
              <Link to={ROUTES.PAYMENT_CREATE} className="mt-3">
                <Button type="button" variant="outline" size="sm">
                  Record Payment
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Customer
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">
                    Amount
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Notes
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Payment Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-900">
                        {payment.customer.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {payment.customer.phone}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-emerald-600">
                      {formatCurrency(parseProductPrice(payment.amount))}
                    </td>
                    <td className="max-w-xs truncate px-4 py-3 text-slate-600">
                      {payment.notes ?? '—'}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {formatDateTime(payment.paymentDate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {meta && (
          <Pagination
            className="mt-4 border-t border-slate-100 pt-4"
            page={meta.page}
            totalPages={meta.totalPages}
            total={meta.total}
            onPageChange={setPage}
          />
        )}
      </Card>
    </div>
  )
}
