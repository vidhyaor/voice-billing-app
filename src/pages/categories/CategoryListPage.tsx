import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button, Card, Input, Pagination, Spinner } from '@/components/ui'
import { useCategoryList, useDeleteCategory } from '@/hooks/useCategories'
import { categoryEditPath, ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'
import { formatDateTime } from '@/utils/date'

const PAGE_SIZE = 10

export function CategoryListPage() {
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const { data, isLoading, isError, refetch } = useCategoryList({
    page,
    limit: PAGE_SIZE,
    name: searchQuery || undefined,
  })

  const deleteCategory = useDeleteCategory()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearchQuery(searchInput)
      setPage(1)
    }, 300)

    return () => window.clearTimeout(timer)
  }, [searchInput])

  async function handleDelete(id: string, name: string) {
    const confirmed = window.confirm(
      `Delete category "${name}"? This cannot be undone.`,
    )

    if (!confirmed) {
      return
    }

    setDeleteError(null)
    setDeletingId(id)

    try {
      await deleteCategory.mutateAsync(id)
    } catch (error) {
      const apiError = error as ApiError
      setDeleteError(apiError.message ?? 'Failed to delete category.')
    } finally {
      setDeletingId(null)
    }
  }

  const categories = data?.data ?? []
  const meta = data?.meta

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Categories</h2>
          <p className="mt-1 text-slate-500">
            Manage product categories for your catalog.
          </p>
        </div>
        <Link to={ROUTES.CATEGORY_CREATE}>
          <Button type="button">Create Category</Button>
        </Link>
      </div>

      {deleteError && <Alert variant="error">{deleteError}</Alert>}

      {isError && (
        <Alert variant="error">
          Unable to load categories.{' '}
          <button
            type="button"
            onClick={() => void refetch()}
            className="font-medium underline"
          >
            Retry
          </button>
        </Alert>
      )}

      <Card>
        <div className="mb-4">
          <Input
            placeholder="Search categories by name..."
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
          />
        </div>

        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="text-indigo-600" />
          </div>
        ) : categories.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center text-center">
            <p className="text-sm font-medium text-slate-700">
              No categories found
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {searchQuery
                ? `No results for "${searchQuery}"`
                : 'Create your first category to get started'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Created
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Updated
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {categories.map((category) => (
                  <tr key={category.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {category.name}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {formatDateTime(category.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {formatDateTime(category.updatedAt)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link to={categoryEditPath(category.id)}>
                          <Button type="button" variant="outline" size="sm">
                            Edit
                          </Button>
                        </Link>
                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          isLoading={deletingId === category.id}
                          onClick={() =>
                            void handleDelete(category.id, category.name)
                          }
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {meta && (
          <Pagination
            className="mt-4 border-t border-slate-100 pt-4"
            page={meta.page}
            totalPages={meta.totalPages}
            total={meta.total}
            onPageChange={setPage}
          />
        )}
      </Card>
    </div>
  )
}
