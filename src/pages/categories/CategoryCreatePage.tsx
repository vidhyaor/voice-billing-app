import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CategoryForm } from '@/components/categories'
import { Alert, Card, CardHeader } from '@/components/ui'
import { useCreateCategory } from '@/hooks/useCategories'
import { ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'

export function CategoryCreatePage() {
  const navigate = useNavigate()
  const createCategory = useCreateCategory()
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(name: string) {
    setError(null)

    try {
      await createCategory.mutateAsync({ name })
      void navigate(ROUTES.CATEGORIES)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message ?? 'Failed to create category.')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Create Category</h2>
        <p className="mt-1 text-slate-500">Add a new product category.</p>
      </div>

      <Card>
        <CardHeader title="Category details" />

        {error && (
          <Alert variant="error" className="mb-4">
            {error}
          </Alert>
        )}

        <CategoryForm
          submitLabel="Create Category"
          isLoading={createCategory.isPending}
          onSubmit={(name) => void handleSubmit(name)}
          onCancel={() => void navigate(ROUTES.CATEGORIES)}
        />
      </Card>
    </div>
  )
}
