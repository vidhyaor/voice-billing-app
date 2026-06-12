import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CategoryForm } from '@/components/categories'
import { Alert, Card, CardHeader, Spinner } from '@/components/ui'
import { useCategory, useUpdateCategory } from '@/hooks/useCategories'
import { ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'

export function CategoryEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: category, isLoading, isError } = useCategory(id)
  const updateCategory = useUpdateCategory()
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(name: string) {
    if (!id) {
      return
    }

    setError(null)

    try {
      await updateCategory.mutateAsync({ id, input: { name } })
      void navigate(ROUTES.CATEGORIES)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message ?? 'Failed to update category.')
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <Spinner size="lg" className="text-indigo-600" />
      </div>
    )
  }

  if (isError || !category) {
    return (
      <Alert variant="error">
        Category not found.{' '}
        <button
          type="button"
          onClick={() => void navigate(ROUTES.CATEGORIES)}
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
        <h2 className="text-2xl font-bold text-slate-900">Edit Category</h2>
        <p className="mt-1 text-slate-500">Update category details.</p>
      </div>

      <Card>
        <CardHeader title="Category details" />

        {error && (
          <Alert variant="error" className="mb-4">
            {error}
          </Alert>
        )}

        <CategoryForm
          key={category.id}
          initialName={category.name}
          submitLabel="Save Changes"
          isLoading={updateCategory.isPending}
          onSubmit={(name) => void handleSubmit(name)}
          onCancel={() => void navigate(ROUTES.CATEGORIES)}
        />
      </Card>
    </div>
  )
}
