import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PaymentForm } from '@/components/payments'
import { Alert, Card, CardHeader } from '@/components/ui'
import { useCreatePayment } from '@/hooks/usePayments'
import { ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'

export function PaymentCreatePage() {
  const navigate = useNavigate()
  const createPayment = useCreatePayment()
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(
    input: Parameters<typeof createPayment.mutateAsync>[0],
  ) {
    setError(null)

    try {
      await createPayment.mutateAsync(input)
      void navigate(ROUTES.PAYMENTS, {
        state: { message: 'Payment recorded successfully.' },
      })
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message ?? 'Failed to record payment.')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Record Payment</h2>
        <p className="mt-1 text-slate-500">
          Collect payment from a customer and update their outstanding balance.
        </p>
      </div>

      <Card>
        <CardHeader title="Payment details" />

        {error && (
          <Alert variant="error" className="mb-4">
            {error}
          </Alert>
        )}

        <PaymentForm
          submitLabel="Record Payment"
          isLoading={createPayment.isPending}
          onSubmit={(input) => void handleSubmit(input)}
          onCancel={() => void navigate(ROUTES.PAYMENTS)}
        />
      </Card>
    </div>
  )
}
