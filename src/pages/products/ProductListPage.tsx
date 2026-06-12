import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button, Card, Input, Pagination, Spinner } from '@/components/ui'
import { useCategoryList } from '@/hooks/useCategories'
import { useDeleteProduct, useProductList } from '@/hooks/useProductManagement'
import {
  productDetailPath,
  productEditPath,
  ROUTES,
} from '@/routes/paths'
import type { ApiError, ProductSortField, SortOrder } from '@/types'
import { formatCurrency, parseProductPrice } from '@/utils/billing'
import { cn } from '@/utils/cn'

const PAGE_SIZE = 10

const sortOptions: { value: ProductSortField; label: string }[] = [
  { value: 'createdAt', label: 'Created Date' },
  { value: 'name', label: 'Name' },
  { value: 'price', label: 'Price' },
  { value: 'stockQuantity', label: 'Stock' },
  { value: 'productCode', label: 'Product Code' },
]

export function ProductListPage() {
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [inStock, setInStock] = useState<'' | 'true' | 'false'>('')
  const [sortBy, setSortBy] = useState<ProductSortField>('createdAt')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const { data: categoriesData } = useCategoryList({ limit: 100 })
  const categories = categoriesData?.data ?? []

  const { data, isLoading, isError, refetch } = useProductList({
    page,
    limit: PAGE_SIZE,
    q: searchQuery || undefined,
    categoryId: categoryId || undefined,
    inStock: inStock || undefined,
    sortBy,
    sortOrder,
  })

  const deleteProduct = useDeleteProduct()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearchQuery(searchInput)
      setPage(1)
    }, 300)

    return () => window.clearTimeout(timer)
  }, [searchInput])

  async function handleDelete(id: string, name: string) {
    if (!window.confirm(`Delete product "${name}"? This cannot be undone.`)) {
      return
    }

    setDeleteError(null)
    setDeletingId(id)

    try {
      await deleteProduct.mutateAsync(id)
    } catch (error) {
      const apiError = error as ApiError
      setDeleteError(apiError.message ?? 'Failed to delete product.')
    } finally {
      setDeletingId(null)
    }
  }

  const products = data?.data ?? []
  const meta = data?.meta

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Products</h2>
          <p className="mt-1 text-slate-500">
            Manage your product catalog with search, filters, and sorting.
          </p>
        </div>
        <Link to={ROUTES.PRODUCT_CREATE}>
          <Button type="button">Create Product</Button>
        </Link>
      </div>

      {deleteError && <Alert variant="error">{deleteError}</Alert>}

      {isError && (
        <Alert variant="error">
          Unable to load products.{' '}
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
        <div className="mb-4 grid gap-3 lg:grid-cols-4">
          <Input
            placeholder="Search products..."
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
          />

          <select
            value={categoryId}
            onChange={(event) => {
              setCategoryId(event.target.value)
              setPage(1)
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <select
            value={inStock}
            onChange={(event) => {
              setInStock(event.target.value as '' | 'true' | 'false')
              setPage(1)
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="">All stock levels</option>
            <option value="true">In stock</option>
            <option value="false">Out of stock</option>
          </select>

          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value as ProductSortField)
                setPage(1)
              }}
              className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <select
              value={sortOrder}
              onChange={(event) => {
                setSortOrder(event.target.value as SortOrder)
                setPage(1)
              }}
              className="w-28 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="desc">Desc</option>
              <option value="asc">Asc</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="text-indigo-600" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center text-center">
            <p className="text-sm font-medium text-slate-700">No products found</p>
            <p className="mt-1 text-xs text-slate-500">
              {searchQuery
                ? `No results for "${searchQuery}"`
                : 'Create your first product to get started'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Code
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Category
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">
                    Price
                  </th>
                  <th className="px-4 py-3 text-center font-medium text-slate-600">
                    Stock
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Unit
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {product.productCode}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        to={productDetailPath(product.id)}
                        className="font-medium text-indigo-600 hover:text-indigo-500"
                      >
                        {product.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {product.category.name}
                    </td>
                    <td className="px-4 py-3 text-right text-slate-900">
                      {formatCurrency(parseProductPrice(product.price))}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={cn(
                          'inline-flex rounded-full px-2 py-0.5 text-xs font-medium',
                          product.stockQuantity > 0
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-red-50 text-red-700',
                        )}
                      >
                        {product.stockQuantity}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{product.unit}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link to={productDetailPath(product.id)}>
                          <Button type="button" variant="ghost" size="sm">
                            View
                          </Button>
                        </Link>
                        <Link to={productEditPath(product.id)}>
                          <Button type="button" variant="outline" size="sm">
                            Edit
                          </Button>
                        </Link>
                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          isLoading={deletingId === product.id}
                          onClick={() =>
                            void handleDelete(product.id, product.name)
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
