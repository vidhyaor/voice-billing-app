import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProductPicker } from '@/components/product-aliases'
import {
  Alert,
  Button,
  Card,
  Input,
  Pagination,
  Spinner,
} from '@/components/ui'
import {
  useDeleteVoiceLearning,
  useVoiceLearningList,
} from '@/hooks/useVoiceLearnings'
import { ROUTES, voiceLearningEditPath } from '@/routes/paths'
import type { ApiError, SortOrder, VoiceLearningSortField } from '@/types'
import { formatDateTime } from '@/utils/date'
import { cn } from '@/utils/cn'

const PAGE_SIZE = 10

const sortOptions: { value: VoiceLearningSortField; label: string }[] = [
  { value: 'lastUsedAt', label: 'Last Used' },
  { value: 'phrase', label: 'Phrase' },
  { value: 'usageCount', label: 'Usage Count' },
]

export function VoiceLearningListPage() {
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [productFilter, setProductFilter] = useState<{
    id: string
    name: string
    productCode: string
  } | null>(null)
  const [sortBy, setSortBy] = useState<VoiceLearningSortField>('lastUsedAt')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const { data, isLoading, isError, refetch } = useVoiceLearningList({
    page,
    limit: PAGE_SIZE,
    q: searchQuery || undefined,
    productId: productFilter?.id,
    sortBy,
    sortOrder,
  })

  const deleteLearning = useDeleteVoiceLearning()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearchQuery(searchInput)
      setPage(1)
    }, 300)

    return () => window.clearTimeout(timer)
  }, [searchInput])

  async function handleDelete(id: string, phrase: string) {
    if (
      !window.confirm(
        `Delete mapping for "${phrase}"? This cannot be undone.`,
      )
    ) {
      return
    }

    setDeleteError(null)
    setDeletingId(id)

    try {
      await deleteLearning.mutateAsync(id)
    } catch (error) {
      const apiError = error as ApiError
      setDeleteError(apiError.message ?? 'Failed to delete mapping.')
    } finally {
      setDeletingId(null)
    }
  }

  const learnings = data?.data ?? []
  const meta = data?.meta

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Voice Learning</h2>
        <p className="mt-1 text-slate-500">
          Review phrases learned from voice search and their product mappings.
        </p>
      </div>

      {deleteError && <Alert variant="error">{deleteError}</Alert>}

      {isError && (
        <Alert variant="error">
          Unable to load voice learning mappings.{' '}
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
        <div className="mb-4 grid gap-4 lg:grid-cols-2">
          <Input
            placeholder="Search phrases..."
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
          />
          <ProductPicker
            label="Filter by product"
            selectedProduct={productFilter}
            onSelect={(product) => {
              setProductFilter({
                id: product.id,
                name: product.name,
                productCode: product.productCode,
              })
              setPage(1)
            }}
            onClear={() => {
              setProductFilter(null)
              setPage(1)
            }}
          />
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-slate-600">
            Sort by
            <select
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value as VoiceLearningSortField)
                setPage(1)
              }}
              className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            Order
            <select
              value={sortOrder}
              onChange={(event) => {
                setSortOrder(event.target.value as SortOrder)
                setPage(1)
              }}
              className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900"
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </label>
        </div>

        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="text-indigo-600" />
          </div>
        ) : learnings.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center text-center">
            <p className="text-sm font-medium text-slate-700">
              No learned mappings found
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {searchQuery || productFilter
                ? 'Try adjusting your search or filters'
                : 'Mappings appear here after voice search on the Billing page'}
            </p>
            {!searchQuery && !productFilter && (
              <Link to={ROUTES.BILLING} className="mt-3">
                <Button type="button" variant="outline" size="sm">
                  Go to Billing
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Phrase
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Mapped Product
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Usage Count
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Last Used
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {learnings.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {item.phrase}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-900">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.product.productCode}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                          item.usageCount > 0
                            ? 'bg-indigo-50 text-indigo-700'
                            : 'bg-slate-100 text-slate-600',
                        )}
                      >
                        {item.usageCount}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {item.lastUsedAt
                        ? formatDateTime(item.lastUsedAt)
                        : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link to={voiceLearningEditPath(item.id)}>
                          <Button type="button" variant="outline" size="sm">
                            Edit
                          </Button>
                        </Link>
                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          isLoading={deletingId === item.id}
                          onClick={() =>
                            void handleDelete(item.id, item.phrase)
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
