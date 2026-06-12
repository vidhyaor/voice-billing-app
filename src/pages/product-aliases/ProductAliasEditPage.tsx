import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ProductAliasForm } from '@/components/product-aliases'
import { Alert, Card, CardHeader, Spinner } from '@/components/ui'
import {
  useProductAlias,
  useUpdateProductAlias,
} from '@/hooks/useProductAliases'
import { ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'

export function ProductAliasEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: alias, isLoading, isError } = useProductAlias(id)
  const updateAlias = useUpdateProductAlias()
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(values: { alias: string; productId: string }) {
    if (!id || !alias) {
      return
    }

    setError(null)

    const input: { alias?: string; productId?: string } = {}

    if (values.alias !== alias.alias) {
      input.alias = values.alias
    }

    if (values.productId !== alias.productId) {
      input.productId = values.productId
    }

    if (Object.keys(input).length === 0) {
      void navigate(ROUTES.PRODUCT_ALIASES)
      return
    }

    try {
      await updateAlias.mutateAsync({ id, input })
      void navigate(ROUTES.PRODUCT_ALIASES)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message ?? 'Failed to update alias.')
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <Spinner size="lg" className="text-indigo-600" />
      </div>
    )
  }

  if (isError || !alias) {
    return (
      <Alert variant="error">
        Product alias not found.{' '}
        <button
          type="button"
          onClick={() => void navigate(ROUTES.PRODUCT_ALIASES)}
          className="font-medium underline"
        >
          Back to list
        </button>
      </Alert>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Edit Product Alias</h2>
        <p className="mt-1 text-slate-500">
          Update alias text or reassign to a different product.
        </p>
      </div>

      <Card>
        <CardHeader
          title="Alias details"
          description={`Usage count: ${alias.usageCount}`}
        />

        {error && (
          <Alert variant="error" className="mb-4">
            {error}
          </Alert>
        )}

        <ProductAliasForm
          key={alias.id}
          initialAlias={alias.alias}
          initialProduct={alias.product}
          submitLabel="Save Changes"
          isLoading={updateAlias.isPending}
          onSubmit={(values) => void handleSubmit(values)}
          onCancel={() => void navigate(ROUTES.PRODUCT_ALIASES)}
        />
      </Card>
    </div>
  )
}
