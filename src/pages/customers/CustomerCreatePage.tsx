import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CustomerForm } from '@/components/customers'
import { Alert, Card, CardHeader } from '@/components/ui'
import { useCreateCustomer } from '@/hooks/useCustomerManagement'
import { customerDetailPath, ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'

export function CustomerCreatePage() {
  const navigate = useNavigate()
  const createCustomer = useCreateCustomer()
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(
    values: Parameters<typeof createCustomer.mutateAsync>[0],
  ) {
    setError(null)

    try {
      const customer = await createCustomer.mutateAsync(values)
      void navigate(customerDetailPath(customer.id))
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message ?? 'Failed to create customer.')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Create Customer</h2>
        <p className="mt-1 text-slate-500">Add a new customer to your ledger.</p>
      </div>

      <Card>
        <CardHeader title="Customer details" />

        {error && (
          <Alert variant="error" className="mb-4">
            {error}
          </Alert>
        )}

        <CustomerForm
          submitLabel="Create Customer"
          isLoading={createCustomer.isPending}
          onSubmit={(values) => void handleSubmit(values)}
          onCancel={() => void navigate(ROUTES.CUSTOMERS)}
        />
      </Card>
    </div>
  )
}
