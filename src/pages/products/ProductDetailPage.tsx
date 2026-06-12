import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Alert, Button, Card, CardHeader, Spinner } from '@/components/ui'
import { useDeleteProduct, useProduct } from '@/hooks/useProductManagement'
import { productEditPath, ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'
import { formatCurrency, parseProductPrice } from '@/utils/billing'
import { formatDateTime } from '@/utils/date'

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: product, isLoading, isError } = useProduct(id)
  const deleteProduct = useDeleteProduct()
  const [error, setError] = useState<string | null>(null)

  async function handleDelete() {
    if (!product || !id) {
      return
    }

    if (
      !window.confirm(`Delete product "${product.name}"? This cannot be undone.`)
    ) {
      return
    }

    setError(null)

    try {
      await deleteProduct.mutateAsync(id)
      void navigate(ROUTES.PRODUCTS)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message ?? 'Failed to delete product.')
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <Spinner size="lg" className="text-indigo-600" />
      </div>
    )
  }

  if (isError || !product) {
    return (
      <Alert variant="error">
        Product not found.{' '}
        <button
          type="button"
          onClick={() => void navigate(ROUTES.PRODUCTS)}
          className="font-medium underline"
        >
          Back to list
        </button>
      </Alert>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{product.name}</h2>
          <p className="mt-1 text-slate-500">{product.productCode}</p>
        </div>
        <div className="flex gap-2">
          <Link to={productEditPath(product.id)}>
            <Button type="button" variant="outline">
              Edit
            </Button>
          </Link>
          <Button
            type="button"
            variant="danger"
            isLoading={deleteProduct.isPending}
            onClick={() => void handleDelete()}
          >
            Delete
          </Button>
        </div>
      </div>

      {error && <Alert variant="error">{error}</Alert>}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Product Information" />
          <dl className="space-y-3 text-sm">
            <DetailRow label="Product Code" value={product.productCode} />
            <DetailRow label="Name" value={product.name} />
            <DetailRow label="Category" value={product.category.name} />
            <DetailRow label="Unit" value={product.unit} />
            <DetailRow
              label="Price"
              value={formatCurrency(parseProductPrice(product.price))}
            />
            <DetailRow label="Stock Quantity" value={String(product.stockQuantity)} />
          </dl>
        </Card>

        <Card>
          <CardHeader title="Additional Details" />
          <dl className="space-y-3 text-sm">
            <DetailRow
              label="Description"
              value={product.description ?? '—'}
            />
            <DetailRow
              label="Aliases"
              value={
                product.aliases.length > 0 ? product.aliases.join(', ') : '—'
              }
            />
            <DetailRow
              label="Created"
              value={formatDateTime(product.createdAt)}
            />
            <DetailRow
              label="Updated"
              value={formatDateTime(product.updatedAt)}
            />
          </dl>
        </Card>
      </div>
    </div>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-100 pb-3 last:border-0">
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-right font-medium text-slate-900">{value}</dd>
    </div>
  )
}
