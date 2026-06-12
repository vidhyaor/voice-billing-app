import { Input } from '@/components/ui'
import type { BillTotals, PaymentType } from '@/types'
import { formatCurrency } from '@/utils/billing'
import { cn } from '@/utils/cn'

const paymentTypes: { value: PaymentType; label: string }[] = [
  { value: 'CASH', label: 'Cash' },
  { value: 'CARD', label: 'Card' },
  { value: 'UPI', label: 'UPI' },
  { value: 'CREDIT', label: 'Credit' },
]

interface BillSummaryProps {
  totals: BillTotals
  taxRate: number
  discount: number
  paymentType: PaymentType
  onDiscountChange: (value: number) => void
  onTaxRateChange: (value: number) => void
  onPaymentTypeChange: (value: PaymentType) => void
}

export function BillSummary({
  totals,
  taxRate,
  discount,
  paymentType,
  onDiscountChange,
  onTaxRateChange,
  onPaymentTypeChange,
}: BillSummaryProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Input
          label="Discount (₹)"
          type="number"
          min={0}
          step="0.01"
          value={discount || ''}
          onChange={(event) =>
            onDiscountChange(Number(event.target.value) || 0)
          }
        />
        <Input
          label="Tax Rate (%)"
          type="number"
          min={0}
          step="0.01"
          value={taxRate || ''}
          onChange={(event) => onTaxRateChange(Number(event.target.value) || 0)}
        />
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Payment Type
          </label>
          <select
            value={paymentType}
            onChange={(event) =>
              onPaymentTypeChange(event.target.value as PaymentType)
            }
            className={cn(
              'block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900',
              'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20',
            )}
          >
            {paymentTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
        <div className="flex justify-between text-slate-600">
          <dt>Subtotal</dt>
          <dd className="font-medium text-slate-900">
            {formatCurrency(totals.subtotal)}
          </dd>
        </div>
        <div className="flex justify-between text-slate-600">
          <dt>Discount</dt>
          <dd className="font-medium text-red-600">
            -{formatCurrency(totals.discount)}
          </dd>
        </div>
        <div className="flex justify-between text-slate-600">
          <dt>Tax ({taxRate}%)</dt>
          <dd className="font-medium text-slate-900">
            {formatCurrency(totals.tax)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-semibold text-slate-900">
          <dt>Total</dt>
          <dd className="text-indigo-600">{formatCurrency(totals.total)}</dd>
        </div>
      </dl>
    </div>
  )
}
