import { useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  InvoiceStatusBadge,
  PrintableInvoice,
} from '@/components/invoices'
import { Alert, Button, Card, CardHeader, Spinner } from '@/components/ui'
import { useInvoice } from '@/hooks/useInvoices'
import { ROUTES } from '@/routes/paths'
import { formatCurrency } from '@/utils/billing'
import { formatDateTime } from '@/utils/date'
import { downloadInvoicePdf } from '@/utils/invoicePdf'
import { parseMoney, paymentTypeLabel } from '@/utils/invoice'

export function InvoiceDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const printRef = useRef<HTMLDivElement>(null)
  const { data: invoice, isLoading, isError } = useInvoice(id)

  function handlePrint() {
    window.print()
  }

  function handleDownloadPdf() {
    if (!invoice) {
      return
    }

    downloadInvoicePdf(invoice)
  }

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <Spinner size="lg" className="text-indigo-600" />
      </div>
    )
  }

  if (isError || !invoice) {
    return (
      <Alert variant="error">
        Invoice not found.{' '}
        <button
          type="button"
          onClick={() => void navigate(ROUTES.INVOICES)}
          className="font-medium underline"
        >
          Back to list
        </button>
      </Alert>
    )
  }

  return (
    <>
      <div className="space-y-6 print:hidden">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">
              <Link
                to={ROUTES.INVOICES}
                className="text-indigo-600 hover:text-indigo-500"
              >
                Invoices
              </Link>
              {' / '}
              {invoice.invoiceNumber}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {invoice.invoiceNumber}
            </h2>
            <p className="mt-1 text-slate-500">
              {formatDateTime(invoice.createdAt)} ·{' '}
              {paymentTypeLabel(invoice.paymentType)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={handlePrint}>
              Print Invoice
            </Button>
            <Button type="button" onClick={handleDownloadPdf}>
              Download PDF
            </Button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader title="Line Items" />
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-slate-600">
                      Product
                    </th>
                    <th className="px-4 py-3 text-center font-medium text-slate-600">
                      Qty
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-slate-600">
                      Unit Price
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-slate-600">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invoice.items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-900">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.product.productCode} · {item.product.unit}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-center text-slate-700">
                        {item.quantity}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-700">
                        {formatCurrency(parseMoney(item.unitPrice))}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-slate-900">
                        {formatCurrency(parseMoney(item.amount))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader title="Customer" />
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-slate-500">Name</dt>
                  <dd className="font-medium text-slate-900">
                    {invoice.customer.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Phone</dt>
                  <dd className="text-slate-900">{invoice.customer.phone}</dd>
                </div>
              </dl>
            </Card>

            <Card>
              <CardHeader title="Summary" />
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between py-1">
                  <dt className="text-slate-500">Status</dt>
                  <dd>
                    <InvoiceStatusBadge status={invoice.status} />
                  </dd>
                </div>
                <div className="flex justify-between py-1">
                  <dt className="text-slate-500">Subtotal</dt>
                  <dd className="text-slate-900">
                    {formatCurrency(parseMoney(invoice.subtotal))}
                  </dd>
                </div>
                <div className="flex justify-between py-1">
                  <dt className="text-slate-500">Discount</dt>
                  <dd className="text-slate-900">
                    -{formatCurrency(parseMoney(invoice.discount))}
                  </dd>
                </div>
                <div className="flex justify-between py-1">
                  <dt className="text-slate-500">Tax</dt>
                  <dd className="text-slate-900">
                    {formatCurrency(parseMoney(invoice.tax))}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold">
                  <dt className="text-slate-900">Total</dt>
                  <dd className="text-slate-900">
                    {formatCurrency(parseMoney(invoice.total))}
                  </dd>
                </div>
              </dl>
            </Card>
          </div>
        </div>
      </div>

      <div className="print-only">
        <PrintableInvoice ref={printRef} invoice={invoice} />
      </div>
    </>
  )
}
