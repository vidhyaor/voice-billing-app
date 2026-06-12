import { Link, useNavigate, useParams } from 'react-router-dom'
import { Alert, Button, Card, CardHeader, Spinner } from '@/components/ui'
import {
  useCustomerInvoices,
  useCustomerLedger,
} from '@/hooks/useCustomerManagement'
import { ROUTES } from '@/routes/paths'
import { formatCurrency, parseProductPrice } from '@/utils/billing'
import { formatDateTime } from '@/utils/date'
import { cn } from '@/utils/cn'

export function CustomerDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: ledger, isLoading, isError } = useCustomerLedger(id)
  const { data: invoicesData, isLoading: invoicesLoading } =
    useCustomerInvoices(id)

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <Spinner size="lg" className="text-indigo-600" />
      </div>
    )
  }

  if (isError || !ledger) {
    return (
      <Alert variant="error">
        Customer not found.{' '}
        <button
          type="button"
          onClick={() => void navigate(ROUTES.CUSTOMERS)}
          className="font-medium underline"
        >
          Back to list
        </button>
      </Alert>
    )
  }

  const invoices = invoicesData?.data ?? []
  const outstanding = parseProductPrice(ledger.summary.outstandingBalance)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{ledger.name}</h2>
          <p className="mt-1 text-slate-500">{ledger.phone}</p>
          {ledger.address && (
            <p className="mt-1 text-sm text-slate-500">{ledger.address}</p>
          )}
        </div>
        <Link to={ROUTES.CUSTOMERS}>
          <Button type="button" variant="outline">
            Back to List
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Outstanding Balance"
          value={formatCurrency(outstanding)}
          accent={outstanding > 0 ? 'amber' : 'emerald'}
        />
        <SummaryCard
          title="Total Credit Sales"
          value={formatCurrency(
            parseProductPrice(ledger.summary.totalCreditSales),
          )}
          accent="indigo"
        />
        <SummaryCard
          title="Payments Collected"
          value={formatCurrency(
            parseProductPrice(ledger.summary.totalPaymentsCollected),
          )}
          accent="emerald"
        />
        <SummaryCard
          title="Credit Invoices"
          value={String(ledger.summary.creditInvoiceCount)}
          accent="sky"
        />
      </div>

      <Card>
        <CardHeader
          title="Invoices"
          description="All invoices for this customer"
        />
        {invoicesLoading ? (
          <div className="flex h-32 items-center justify-center">
            <Spinner className="text-indigo-600" />
          </div>
        ) : invoices.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">
            No invoices found for this customer.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Invoice #
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Payment Type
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

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader
            title="Payments"
            description={`${ledger.summary.paymentCount} total payments`}
          />
          {ledger.paymentHistory.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">
              No payments recorded yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50">
                  <tr>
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
                  {ledger.paymentHistory.map((payment) => (
                    <tr key={payment.id} className="hover:bg-slate-50/80">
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

        <Card>
          <CardHeader
            title="Credit History"
            description="Credit sales contributing to outstanding balance"
          />
          {ledger.creditSales.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">
              No credit sales on record.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-slate-600">
                      Invoice #
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-slate-600">
                      Status
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-slate-600">
                      Amount
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-slate-600">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ledger.creditSales.map((sale) => (
                    <tr key={sale.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3 font-medium text-slate-900">
                        {sale.invoiceNumber}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={sale.status} />
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-amber-600">
                        {formatCurrency(parseProductPrice(sale.total))}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-500">
                        {formatDateTime(sale.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

function SummaryCard({
  title,
  value,
  accent,
}: {
  title: string
  value: string
  accent: 'indigo' | 'emerald' | 'amber' | 'sky'
}) {
  const accentStyles = {
    indigo: 'text-indigo-600',
    emerald: 'text-emerald-600',
    amber: 'text-amber-600',
    sky: 'text-sky-600',
  }

  return (
    <Card>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className={cn('mt-2 text-2xl font-bold', accentStyles[accent])}>
        {value}
      </p>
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
