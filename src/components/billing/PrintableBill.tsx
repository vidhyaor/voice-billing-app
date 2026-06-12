import { forwardRef } from 'react'
import type { BillItem, BillTotals, Customer } from '@/types'
import { formatCurrency } from '@/utils/billing'

interface PrintableBillProps {
  invoiceNumber: string | null
  customer: Customer | null
  items: BillItem[]
  totals: BillTotals
  taxRate: number
  paymentType: string
}

export const PrintableBill = forwardRef<HTMLDivElement, PrintableBillProps>(
  ({ invoiceNumber, customer, items, totals, taxRate, paymentType }, ref) => {
    return (
      <div ref={ref}>
        <div className="p-8 text-black">
          <header className="mb-6 border-b border-slate-300 pb-4">
            <h1 className="text-2xl font-bold">Voice Billing UI</h1>
            <p className="mt-1 text-sm text-slate-600">
              Invoice: {invoiceNumber ?? 'DRAFT'}
            </p>
            {customer && (
              <p className="text-sm text-slate-600">
                Customer: {customer.name} ({customer.phone})
              </p>
            )}
            <p className="text-sm text-slate-600">
              Payment: {paymentType} · Date:{' '}
              {new Date().toLocaleString('en-IN')}
            </p>
          </header>

          <table className="mb-6 w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="py-2 text-left">Product</th>
                <th className="py-2 text-center">Qty</th>
                <th className="py-2 text-right">Price</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-slate-200">
                  <td className="py-2">{item.name}</td>
                  <td className="py-2 text-center">{item.quantity}</td>
                  <td className="py-2 text-right">
                    {formatCurrency(item.price)}
                  </td>
                  <td className="py-2 text-right">
                    {formatCurrency(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="ml-auto w-64 space-y-1 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(totals.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Discount</span>
              <span>-{formatCurrency(totals.discount)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax ({taxRate}%)</span>
              <span>{formatCurrency(totals.tax)}</span>
            </div>
            <div className="flex justify-between border-t border-slate-300 pt-2 text-base font-bold">
              <span>Total</span>
              <span>{formatCurrency(totals.total)}</span>
            </div>
          </div>
        </div>
      </div>
    )
  },
)

PrintableBill.displayName = 'PrintableBill'
