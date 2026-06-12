import { forwardRef } from 'react'
import type { Invoice } from '@/types'
import { formatCurrency } from '@/utils/billing'
import { formatDateTime } from '@/utils/date'
import { parseMoney, paymentTypeLabel } from '@/utils/invoice'
import { InvoiceStatusBadge } from './InvoiceStatusBadge'

interface PrintableInvoiceProps {
  invoice: Invoice
}

export const PrintableInvoice = forwardRef<HTMLDivElement, PrintableInvoiceProps>(
  ({ invoice }, ref) => {
    return (
      <div ref={ref}>
        <div className="p-8 text-black">
          <header className="mb-6 border-b border-slate-300 pb-4">
            <h1 className="text-2xl font-bold">Voice Billing UI</h1>
            <p className="mt-1 text-sm text-slate-600">
              Invoice: {invoice.invoiceNumber}
            </p>
            <p className="text-sm text-slate-600">
              Customer: {invoice.customer.name} ({invoice.customer.phone})
            </p>
            <p className="text-sm text-slate-600">
              Payment: {paymentTypeLabel(invoice.paymentType)} · Date:{' '}
              {formatDateTime(invoice.createdAt)}
            </p>
            <div className="mt-2 print:hidden">
              <InvoiceStatusBadge status={invoice.status} />
            </div>
            <p className="mt-1 hidden text-sm text-slate-600 print:block">
              Status: {invoice.status}
            </p>
          </header>

          <table className="mb-6 w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="py-2 text-left">Product</th>
                <th className="py-2 text-left">Code</th>
                <th className="py-2 text-center">Qty</th>
                <th className="py-2 text-right">Unit Price</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.id} className="border-b border-slate-200">
                  <td className="py-2">{item.product.name}</td>
                  <td className="py-2 text-slate-600">
                    {item.product.productCode}
                  </td>
                  <td className="py-2 text-center">{item.quantity}</td>
                  <td className="py-2 text-right">
                    {formatCurrency(parseMoney(item.unitPrice))}
                  </td>
                  <td className="py-2 text-right">
                    {formatCurrency(parseMoney(item.amount))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="ml-auto w-64 space-y-1 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(parseMoney(invoice.subtotal))}</span>
            </div>
            <div className="flex justify-between">
              <span>Discount</span>
              <span>-{formatCurrency(parseMoney(invoice.discount))}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>{formatCurrency(parseMoney(invoice.tax))}</span>
            </div>
            <div className="flex justify-between border-t border-slate-300 pt-2 text-base font-bold">
              <span>Total</span>
              <span>{formatCurrency(parseMoney(invoice.total))}</span>
            </div>
          </div>
        </div>
      </div>
    )
  },
)

PrintableInvoice.displayName = 'PrintableInvoice'
