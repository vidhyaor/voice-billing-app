import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ProductAliasForm } from '@/components/product-aliases'
import { Alert, Card, CardHeader } from '@/components/ui'
import { useCreateProductAlias } from '@/hooks/useProductAliases'
import { ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'

export function ProductAliasCreatePage() {
  const navigate = useNavigate()
  const createAlias = useCreateProductAlias()
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(values: { alias: string; productId: string }) {
    setError(null)

    try {
      await createAlias.mutateAsync(values)
      void navigate(ROUTES.PRODUCT_ALIASES)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message ?? 'Failed to create alias.')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Add Product Alias</h2>
        <p className="mt-1 text-slate-500">
          Link a spoken name to a product for voice search.
        </p>
      </div>

      <Card>
        <CardHeader title="Alias details" />

        {error && (
          <Alert variant="error" className="mb-4">
            {error}
          </Alert>
        )}

        <ProductAliasForm
          submitLabel="Add Alias"
          isLoading={createAlias.isPending}
          onSubmit={(values) => void handleSubmit(values)}
          onCancel={() => void navigate(ROUTES.PRODUCT_ALIASES)}
        />
      </Card>
    </div>
  )
}
