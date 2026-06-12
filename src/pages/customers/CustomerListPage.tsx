import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button, Card, Input, Pagination, Spinner } from '@/components/ui'
import { useCustomerList } from '@/hooks/useCustomerManagement'
import { customerDetailPath, ROUTES } from '@/routes/paths'
import type { CustomerSortField, SortOrder } from '@/types'
import { formatCurrency, parseProductPrice } from '@/utils/billing'
import { formatDateTime } from '@/utils/date'
import { cn } from '@/utils/cn'

const PAGE_SIZE = 10

const sortOptions: { value: CustomerSortField; label: string }[] = [
  { value: 'createdAt', label: 'Created Date' },
  { value: 'name', label: 'Name' },
  { value: 'outstandingBalance', label: 'Outstanding' },
]

export function CustomerListPage() {
  const [page, setPage] = useState(1)
  const [nameSearch, setNameSearch] = useState('')
  const [phoneSearch, setPhoneSearch] = useState('')
  const [debouncedName, setDebouncedName] = useState('')
  const [debouncedPhone, setDebouncedPhone] = useState('')
  const [hasOutstanding, setHasOutstanding] = useState<'' | 'true' | 'false'>('')
  const [sortBy, setSortBy] = useState<CustomerSortField>('createdAt')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')

  const { data, isLoading, isError, refetch } = useCustomerList({
    page,
    limit: PAGE_SIZE,
    name: debouncedName || undefined,
    phone: debouncedPhone || undefined,
    hasOutstanding: hasOutstanding || undefined,
    sortBy,
    sortOrder,
  })

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedName(nameSearch)
      setDebouncedPhone(phoneSearch)
      setPage(1)
    }, 300)

    return () => window.clearTimeout(timer)
  }, [nameSearch, phoneSearch])

  const customers = data?.data ?? []
  const meta = data?.meta

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Customers</h2>
          <p className="mt-1 text-slate-500">
            Manage customers and track outstanding balances.
          </p>
        </div>
        <Link to={ROUTES.CUSTOMER_CREATE}>
          <Button type="button">Create Customer</Button>
        </Link>
      </div>

      {isError && (
        <Alert variant="error">
          Unable to load customers.{' '}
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
            placeholder="Search by name..."
            value={nameSearch}
            onChange={(event) => setNameSearch(event.target.value)}
          />
          <Input
            placeholder="Search by phone..."
            value={phoneSearch}
            onChange={(event) => setPhoneSearch(event.target.value)}
          />
          <select
            value={hasOutstanding}
            onChange={(event) => {
              setHasOutstanding(event.target.value as '' | 'true' | 'false')
              setPage(1)
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="">All balances</option>
            <option value="true">Has outstanding</option>
            <option value="false">No outstanding</option>
          </select>
          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value as CustomerSortField)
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
        ) : customers.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center text-center">
            <p className="text-sm font-medium text-slate-700">No customers found</p>
            <p className="mt-1 text-xs text-slate-500">
              Create a customer to get started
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
                    Phone
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">
                    Outstanding
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Created
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3">
                      <Link
                        to={customerDetailPath(customer.id)}
                        className="font-medium text-indigo-600 hover:text-indigo-500"
                      >
                        {customer.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{customer.phone}</td>
                    <td className="px-4 py-3 text-right">
                      <span
                        className={cn(
                          'font-medium',
                          parseProductPrice(customer.outstandingBalance) > 0
                            ? 'text-amber-600'
                            : 'text-slate-900',
                        )}
                      >
                        {formatCurrency(
                          parseProductPrice(customer.outstandingBalance),
                        )}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {formatDateTime(customer.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link to={customerDetailPath(customer.id)}>
                        <Button type="button" variant="outline" size="sm">
                          View Details
                        </Button>
                      </Link>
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
