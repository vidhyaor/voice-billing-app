import { type FormEvent, useState } from 'react'
import { CustomerSearch } from '@/components/billing/CustomerSearch'
import { Button, Input } from '@/components/ui'
import type { Customer } from '@/types'
import {
  getDefaultPaymentDate,
  hasPaymentErrors,
  paymentFormToInput,
  validatePaymentForm,
  type PaymentFormErrors,
  type PaymentFormValues,
} from '@/utils/validation/payment'

interface PaymentFormProps {
  submitLabel: string
  isLoading?: boolean
  onSubmit: (input: ReturnType<typeof paymentFormToInput>) => void
  onCancel: () => void
}

export function PaymentForm({
  submitLabel,
  isLoading,
  onSubmit,
  onCancel,
}: PaymentFormProps) {
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [values, setValues] = useState<PaymentFormValues>({
    amount: '',
    notes: '',
    paymentDate: getDefaultPaymentDate(),
  })
  const [errors, setErrors] = useState<PaymentFormErrors>({})

  function updateField<K extends keyof PaymentFormValues>(
    field: K,
    value: PaymentFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined, customerId: undefined }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validatePaymentForm(values, customer?.id ?? '')
    setErrors(validationErrors)

    if (hasPaymentErrors(validationErrors) || !customer) {
      return
    }

    onSubmit(paymentFormToInput(values, customer.id))
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      <div>
        <CustomerSearch
          selectedCustomer={customer}
          onSelect={setCustomer}
          onClear={() => {
            setCustomer(null)
            setErrors((prev) => ({ ...prev, customerId: undefined }))
          }}
        />
        {errors.customerId && (
          <p className="mt-1.5 text-sm text-red-600">{errors.customerId}</p>
        )}
      </div>

      <Input
        label="Amount"
        name="amount"
        type="number"
        min="0.01"
        step="0.01"
        placeholder="0.00"
        value={values.amount}
        onChange={(event) => updateField('amount', event.target.value)}
        error={errors.amount}
        disabled={isLoading}
      />

      <Input
        label="Payment Date"
        name="paymentDate"
        type="datetime-local"
        value={values.paymentDate}
        onChange={(event) => updateField('paymentDate', event.target.value)}
        error={errors.paymentDate}
        disabled={isLoading}
      />

      <div>
        <label
          htmlFor="payment-notes"
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          Notes
        </label>
        <textarea
          id="payment-notes"
          name="notes"
          rows={3}
          placeholder="Optional payment notes..."
          value={values.notes}
          onChange={(event) => updateField('notes', event.target.value)}
          disabled={isLoading}
          className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50"
        />
        {errors.notes && (
          <p className="mt-1.5 text-sm text-red-600">{errors.notes}</p>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" isLoading={isLoading}>
          {submitLabel}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
