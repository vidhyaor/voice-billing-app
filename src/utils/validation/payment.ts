export interface PaymentFormValues {
  amount: string
  notes: string
  paymentDate: string
}

export interface PaymentFormErrors {
  customerId?: string
  amount?: string
  notes?: string
  paymentDate?: string
}

export function getDefaultPaymentDate(): string {
  const now = new Date()
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset())
  return now.toISOString().slice(0, 16)
}

export function validatePaymentForm(
  values: PaymentFormValues,
  customerId: string,
): PaymentFormErrors {
  const errors: PaymentFormErrors = {}

  if (!customerId) {
    errors.customerId = 'Please select a customer.'
  }

  const amount = Number.parseFloat(values.amount)

  if (!values.amount.trim()) {
    errors.amount = 'Amount is required.'
  } else if (Number.isNaN(amount) || amount <= 0) {
    errors.amount = 'Amount must be greater than 0.'
  }

  if (values.notes.length > 500) {
    errors.notes = 'Notes must be 500 characters or less.'
  }

  if (!values.paymentDate) {
    errors.paymentDate = 'Payment date is required.'
  }

  return errors
}

export function hasPaymentErrors(errors: PaymentFormErrors): boolean {
  return Object.values(errors).some(Boolean)
}

export function paymentFormToInput(
  values: PaymentFormValues,
  customerId: string,
) {
  return {
    customerId,
    amount: Number.parseFloat(values.amount),
    paymentDate: new Date(values.paymentDate).toISOString(),
    notes: values.notes.trim() || null,
  }
}
