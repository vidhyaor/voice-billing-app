import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CustomerFilter,
  InvoiceStatusBadge,
} from '@/components/invoices'
import {
  Alert,
  Button,
  Card,
  Input,
  Pagination,
  Spinner,
} from '@/components/ui'
import { useInvoiceList } from '@/hooks/useInvoices'
import { invoiceDetailPath, ROUTES } from '@/routes/paths'
import type {
  InvoiceSortField,
  InvoiceStatus,
  PaymentType,
  SortOrder,
} from '@/types'
import { formatCurrency, parseProductPrice } from '@/utils/billing'
import { formatDateTime } from '@/utils/date'
import {
  paymentTypeLabel,
  toEndOfDayISO,
  toStartOfDayISO,
} from '@/utils/invoice'

const PAGE_SIZE = 10

const sortOptions: { value: InvoiceSortField; label: string }[] = [
  { value: 'createdAt', label: 'Date' },
  { value: 'invoiceNumber', label: 'Invoice Number' },
  { value: 'total', label: 'Total' },
]

const paymentOptions: { value: '' | PaymentType; label: string }[] = [
  { value: '', label: 'All payments' },
  { value: 'CASH', label: 'Cash' },
  { value: 'CARD', label: 'Card' },
  { value: 'UPI', label: 'UPI' },
  { value: 'CREDIT', label: 'Credit' },
]

const statusOptions: { value: '' | InvoiceStatus; label: string }[] = [
  { value: '', label: 'All statuses' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'DRAFT', label: 'Draft' },
  { value: 'CANCELLED', label: 'Cancelled' },
]

export function InvoiceListPage() {
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [customerFilter, setCustomerFilter] = useState<{
    id: string
    name: string
    phone: string
  } | null>(null)
  const [paymentType, setPaymentType] = useState<'' | PaymentType>('')
  const [status, setStatus] = useState<'' | InvoiceStatus>('')
  const [sortBy, setSortBy] = useState<InvoiceSortField>('createdAt')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')

  const { data, isLoading, isError, refetch } = useInvoiceList({
    page,
    limit: PAGE_SIZE,
    invoiceNumber: searchQuery || undefined,
    customerId: customerFilter?.id,
    paymentType: paymentType || undefined,
    status: status || undefined,
    startDate: startDate ? toStartOfDayISO(startDate) : undefined,
    endDate: endDate ? toEndOfDayISO(endDate) : undefined,
    sortBy,
    sortOrder,
  })

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearchQuery(searchInput)
      setPage(1)
    }, 300)

    return () => window.clearTimeout(timer)
  }, [searchInput])

  function handleDateChange(type: 'start' | 'end', value: string) {
    if (type === 'start') {
      setStartDate(value)
    } else {
      setEndDate(value)
    }
    setPage(1)
  }

  const invoices = data?.data ?? []
  const meta = data?.meta

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Invoices</h2>
          <p className="mt-1 text-slate-500">
            Search, filter, and manage saved invoices.
          </p>
        </div>
        <Link to={ROUTES.BILLING}>
          <Button type="button">New Invoice</Button>
        </Link>
      </div>

      {isError && (
        <Alert variant="error">
          Unable to load invoices.{' '}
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
            placeholder="Search by invoice number..."
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
          />
          <CustomerFilter
            selectedCustomer={customerFilter}
            onSelect={(customer) => {
              setCustomerFilter({
                id: customer.id,
                name: customer.name,
                phone: customer.phone,
              })
              setPage(1)
            }}
            onClear={() => {
              setCustomerFilter(null)
              setPage(1)
            }}
          />
        </div>

        <div className="mb-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              From date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(event) =>
                handleDateChange('start', event.target.value)
              }
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              To date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(event) => handleDateChange('end', event.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Payment type
            </label>
            <select
              value={paymentType}
              onChange={(event) => {
                setPaymentType(event.target.value as '' | PaymentType)
                setPage(1)
              }}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
            >
              {paymentOptions.map((option) => (
                <option key={option.value || 'all'} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Status
            </label>
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value as '' | InvoiceStatus)
                setPage(1)
              }}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
            >
              {statusOptions.map((option) => (
                <option key={option.value || 'all'} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-slate-600">
            Sort by
            <select
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value as InvoiceSortField)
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
        ) : invoices.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center text-center">
            <p className="text-sm font-medium text-slate-700">
              No invoices found
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {searchQuery ||
              customerFilter ||
              startDate ||
              endDate ||
              paymentType ||
              status
                ? 'Try adjusting your search or filters'
                : 'Create an invoice from the Billing page'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Invoice
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Customer
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Payment
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Status
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">
                    Total
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">
                    Date
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {invoice.invoiceNumber}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-900">
                        {invoice.customer.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {invoice.customer.phone}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {paymentTypeLabel(invoice.paymentType)}
                    </td>
                    <td className="px-4 py-3">
                      <InvoiceStatusBadge status={invoice.status} />
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-900">
                      {formatCurrency(parseProductPrice(invoice.total))}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {formatDateTime(invoice.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link to={invoiceDetailPath(invoice.id)}>
                        <Button type="button" variant="outline" size="sm">
                          View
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
