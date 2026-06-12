import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ProductForm } from '@/components/products'
import { Alert, Card, CardHeader, Spinner } from '@/components/ui'
import { useCategoryList } from '@/hooks/useCategories'
import { useCreateProduct } from '@/hooks/useProductManagement'
import { ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'

export function ProductCreatePage() {
  const navigate = useNavigate()
  const createProduct = useCreateProduct()
  const { data: categoriesData, isLoading: categoriesLoading } =
    useCategoryList({ limit: 100 })
  const [error, setError] = useState<string | null>(null)

  const categories = categoriesData?.data ?? []

  async function handleSubmit(
    values: Parameters<typeof createProduct.mutateAsync>[0],
  ) {
    setError(null)

    try {
      await createProduct.mutateAsync(values)
      void navigate(ROUTES.PRODUCTS)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message ?? 'Failed to create product.')
    }
  }

  if (categoriesLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <Spinner size="lg" className="text-indigo-600" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Create Product</h2>
        <p className="mt-1 text-slate-500">Add a new product to your catalog.</p>
      </div>

      <Card>
        <CardHeader title="Product details" />

        {categories.length === 0 && (
          <Alert variant="warning" className="mb-4">
            No categories found. Create a category before adding products.
          </Alert>
        )}

        {error && (
          <Alert variant="error" className="mb-4">
            {error}
          </Alert>
        )}

        <ProductForm
          categories={categories}
          submitLabel="Create Product"
          isLoading={createProduct.isPending}
          onSubmit={(values) => void handleSubmit(values)}
          onCancel={() => void navigate(ROUTES.PRODUCTS)}
        />
      </Card>
    </div>
  )
}
