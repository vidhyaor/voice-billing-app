import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ProductForm } from '@/components/products'
import { productToFormValues } from '@/utils/productForm'
import { Alert, Card, CardHeader, Spinner } from '@/components/ui'
import { useCategoryList } from '@/hooks/useCategories'
import { useProduct, useUpdateProduct } from '@/hooks/useProductManagement'
import { ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'

export function ProductEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: product, isLoading, isError } = useProduct(id)
  const { data: categoriesData, isLoading: categoriesLoading } =
    useCategoryList({ limit: 100 })
  const updateProduct = useUpdateProduct()
  const [error, setError] = useState<string | null>(null)

  const categories = categoriesData?.data ?? []

  async function handleSubmit(
    values: Parameters<typeof updateProduct.mutateAsync>[0]['input'],
  ) {
    if (!id) {
      return
    }

    setError(null)

    try {
      await updateProduct.mutateAsync({ id, input: values })
      void navigate(ROUTES.PRODUCTS)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message ?? 'Failed to update product.')
    }
  }

  if (isLoading || categoriesLoading) {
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
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Edit Product</h2>
        <p className="mt-1 text-slate-500">Update product information.</p>
      </div>

      <Card>
        <CardHeader title="Product details" />

        {error && (
          <Alert variant="error" className="mb-4">
            {error}
          </Alert>
        )}

        <ProductForm
          key={product.id}
          categories={categories}
          initialValues={productToFormValues(product)}
          submitLabel="Save Changes"
          isLoading={updateProduct.isPending}
          onSubmit={(values) => void handleSubmit(values)}
          onCancel={() => void navigate(ROUTES.PRODUCTS)}
        />
      </Card>
    </div>
  )
}
